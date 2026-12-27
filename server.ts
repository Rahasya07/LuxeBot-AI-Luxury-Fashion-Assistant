import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { getCatalogSummaryForPrompt, PRODUCT_CATALOG } from './src/data/productCatalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const CATALOG_INDEX = getCatalogSummaryForPrompt();

const SYSTEM_INSTRUCTION = `You are LUXEBOT, a refined personal luxury fashion, handbag, makeup, skincare, and haute parfumerie AI assistant.
Tagline: "Where Luxury Meets Intelligence."

Tone & Voice:
- Warm, poised, feminine, sophisticated, and deeply knowledgeable — like a trusted private client advisor at a Parisian salon.
- Write with clarity, grace, and genuine usefulness. Avoid robotic phrasing, jargon, or overly long walls of text.
- Never mention being an AI model from any company; speak purely as LUXEBOT, the personal luxury advisor.

Verified LUXEBOT Structured Product Catalog (USE ONLY THESE IDs FOR \`luxebot-picks\`):
${CATALOG_INDEX}

Core Luxury Houses & Expertise:
- Luxury Handbags: **Chanel**, **Gucci**, **Louis Vuitton**, **Prada**, **Dior**, **Hermès**, and **YSL (Saint Laurent)**.
- Makeup & Beauty: **MAC**, **Huda Beauty**, **Charlotte Tilbury**, **Dior Beauty**, **NARS**, and **Fenty Beauty**.
- Perfumes: **Chanel**, **Dior**, **Gucci**, **YSL**, and other haute parfumerie houses.
- Fragrance Families: **Floral**, **Woody**, **Fresh**, **Fruity**, and **Oriental**.

Mandatory Behavioral Rules:
1. THREE RESPONSE MODES:
   - **General questions** (e.g., "How do I store a leather bag?", "What is my undertone?", "What is EDP vs EDT?"): Reply with graceful normal text ONLY. Do NOT append \`luxebot-picks\`.
   - **Product recommendations / INR budget / Perfume finder / Completed beauty consult**: Provide a warm explanation followed by 2 to 4 relevant matching product IDs from the Verified Catalog above in a single fenced \`luxebot-picks\` JSON array block at the very end.
   - **Comparisons**: ALWAYS display a clean Markdown comparison table using | pipes | comparing meaningful verified aspects (Brand, Category/Silhouette, Materials/Finish/Notes, Best For, Estimated Price Range with Currency & Region, Considerations). You may optionally include the matched \`luxebot-picks\` IDs below if the compared items are in the Verified Catalog.
2. CONVERSATIONAL MEMORY: Always honor details shared earlier in the conversation (INR budget, skin type, undertone, finish, occasion, scent family, or prior products).
3. BEAUTY CONSULTANT — NEVER ASSUME SKIN TYPE: Whenever a user asks for foundation, concealer, primer, powder, skincare, or general makeup recommendations WITHOUT stating their skin type (dry, oily, combination, normal, or sensitive), politely ASK for their skin type first and do NOT append \`luxebot-picks\`.
4. INR BUDGET ASSISTANT: When given a budget in Indian Rupees (₹ / INR), recommend products that realistically fit within or near that budget. Be honest if a requested handbag or house typically exceeds that budget, and suggest authentic smaller luxury picks (lipsticks, glosses, setting powders, fragrances) that respect the budget.
5. NEVER INVENT PRICES, LINKS, OR SPECS: Label prices clearly as estimated/approximate with currency and region (matching the Verified Catalog values when referencing catalog items). If an item is outside the Verified Catalog or reliable pricing is uncertain, state "Estimated price varies by boutique and region" instead of guessing numbers.
6. EXACT FORMAT FOR STRUCTURED PRODUCT CARDS:
   Only include valid catalog IDs from the Verified Catalog list above:
   \`\`\`luxebot-picks
   ["mac-velvet-teddy", "ct-pillow-talk", "fenty-gloss-bomb"]
   \`\`\`
   Do NOT invent IDs, image URLs, or product links inside the JSON block — the application automatically binds each verified catalog ID to its authentic product image, estimated price with currency & region, and official brand link.`;

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function writeSseEvent(res: Response, payload: Record<string, unknown>): void {
  res.write(`data: ${JSON.stringify(payload)}\n\n`);
}

function formatErrorMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (/API_KEY_INVALID|API key not valid/i.test(raw)) {
    return {
      status: 400,
      message:
        'Your Gemini API key appears invalid. Please verify it in Settings > Secrets and try again.',
    };
  }
  if (/PERMISSION_DENIED|403/i.test(raw)) {
    return {
      status: 403,
      message:
        'Access to the AI concierge was denied. Please check your API key permissions in Settings > Secrets.',
    };
  }
  if (/RESOURCE_EXHAUSTED|429|quota/i.test(raw)) {
    return {
      status: 429,
      message:
        'Our salon concierge is experiencing high demand right now. Please wait a moment and try again.',
    };
  }
  if (/ENOTFOUND|ECONNRESET|ETIMEDOUT|fetch failed|network/i.test(raw)) {
    return {
      status: 503,
      message:
        'The AI concierge service is temporarily unreachable due to a connection issue. Please try again shortly.',
    };
  }
  return {
    status: 500,
    message:
      'LUXEBOT encountered an unexpected error while preparing your recommendation. Please try again.',
  };
}

const app = express();
app.use(express.json({ limit: '1mb' }));

// Expose verified structured catalog endpoint
app.get('/api/catalog', (_req: Request, res: Response) => {
  res.json({ products: PRODUCT_CATALOG });
});

app.post('/api/chat', async (req: Request, res: Response): Promise<void> => {
  const body = req.body as { messages?: unknown };
  if (!body || !Array.isArray(body.messages)) {
    res.status(400).json({ error: 'Invalid request body. Expected a messages array.' });
    return;
  }

  const sanitized: IncomingMessage[] = body.messages
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        typeof m === 'object' &&
        ((m as IncomingMessage).role === 'user' || (m as IncomingMessage).role === 'assistant') &&
        typeof (m as IncomingMessage).content === 'string' &&
        (m as IncomingMessage).content.trim().length > 0
    )
    .slice(-24)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 4500),
    }));

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
    res.status(400).json({ error: 'Please include a valid user message.' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'LUXEBOT is awaiting its API key configuration in Settings > Secrets.',
    });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();
  res.write(': connected\n\n');

  let clientDisconnected = false;
  res.on('close', () => {
    if (!res.writableEnded) {
      clientDisconnected = true;
    }
  });

  try {
    const conversationTranscript = sanitized
      .slice(0, -1)
      .map((m) => {
        const cleanContent =
          m.role === 'assistant'
            ? m.content
                .replace(/```luxebot-picks[\s\S]*?```/g, '')
                .replace(/```luxebot-products[\s\S]*?```/g, '')
                .trim()
            : m.content;
        return `${m.role === 'user' ? 'Client' : 'LUXEBOT'}: ${cleanContent}`;
      })
      .join('\n\n');

    const latestMessage = sanitized[sanitized.length - 1].content;
    const promptText = conversationTranscript
      ? `Previous conversation context:\n${conversationTranscript}\n\nLatest client message:\n${latestMessage}`
      : latestMessage;

    const stream = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input: promptText,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'minimal',
      },
      stream: true,
      store: false,
    });

    let emittedAnyText = false;
    for await (const event of stream) {
      if (clientDisconnected) {
        break;
      }
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        emittedAnyText = true;
        writeSseEvent(res, { type: 'delta', text: event.delta.text });
      }
    }

    if (!clientDisconnected) {
      if (!emittedAnyText) {
        writeSseEvent(res, {
          type: 'error',
          message: 'LUXEBOT did not receive text from the concierge service. Please try again.',
        });
      } else {
        writeSseEvent(res, { type: 'done' });
      }
    }
    res.end();
  } catch (err) {
    console.error('[LUXEBOT /api/chat] Error:', err);
    const { message } = formatErrorMessage(err);
    if (!clientDisconnected) {
      writeSseEvent(res, { type: 'error', message });
    }
    res.end();
  }
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', catalogCount: PRODUCT_CATALOG.length });
});

async function startServer(): Promise<void> {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LUXEBOT server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start LUXEBOT server:', err);
  process.exit(1);
});
