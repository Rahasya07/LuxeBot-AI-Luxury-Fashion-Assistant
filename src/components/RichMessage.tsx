import React from 'react';
import { findCatalogProductsByIds } from '../data/productCatalog';
import { ProductCard } from './ProductCard';
import type { CatalogProduct } from '../types';

interface RichMessageProps {
  content: string;
  onQuickAsk?: (prompt: string) => void;
  onViewProduct?: (product: CatalogProduct) => void;
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-[#4A3B33]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic text-[#6C4B4F]">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <span
          key={`${keyPrefix}-c-${idx++}`}
          className="px-1.5 py-0.5 rounded bg-[#F3E9D9]/70 text-[13px] font-medium text-[#59483F]"
        >
          {token.slice(1, -1)}
        </span>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function parseTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isSeparatorRow(line: string): boolean {
  const cells = parseTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function extractVerifiedCatalogPicks(rawContent: string): {
  markdown: string;
  catalogProducts: CatalogProduct[];
  isPartialBlock: boolean;
} {
  const matchedIds: string[] = [];
  let isPartialBlock = false;

  // Match verified catalog ID blocks ```luxebot-picks ["id1", "id2"] ```
  const picksRegex = /```luxebot-picks\s*([\s\S]*?)```/gi;
  let markdown = rawContent.replace(picksRegex, (_match, jsonBody: string) => {
    try {
      const parsed = JSON.parse(jsonBody.trim()) as unknown;
      if (Array.isArray(parsed)) {
        for (const id of parsed) {
          if (typeof id === 'string') {
            matchedIds.push(id);
          }
        }
      }
    } catch {
      // Ignore malformed JSON silently
    }
    return '';
  });

  // Also strip any legacy luxebot-products blocks cleanly so raw JSON is never displayed
  markdown = markdown.replace(/```luxebot-products\s*[\s\S]*?```/gi, '');

  // Hide incomplete trailing fence while streaming
  const openIdx = markdown.search(/```luxebot-(picks|products)/i);
  if (openIdx !== -1) {
    isPartialBlock = true;
    markdown = markdown.slice(0, openIdx);
  }

  const catalogProducts = findCatalogProductsByIds(matchedIds).slice(0, 4);
  return { markdown: markdown.trim(), catalogProducts, isPartialBlock };
}

export function RichMessage({ content, onQuickAsk, onViewProduct }: RichMessageProps) {
  const { markdown, catalogProducts, isPartialBlock } =
    extractVerifiedCatalogPicks(content);
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let orderedItems: string[] = [];
  let tableLines: string[] = [];
  let blockKey = 0;

  const flushLists = () => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`ul-${blockKey++}`} className="space-y-1.5 pl-4 my-2">
          {listItems.map((item, i) => (
            <li
              key={i}
              className="relative pl-3 text-[14.5px] leading-[1.68] text-[#59483F] before:content-[''] before:absolute before:left-0 before:top-[0.68em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#D6B879]"
            >
              {renderInline(item, `ul-${blockKey}-${i}`)}
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
    if (orderedItems.length > 0) {
      blocks.push(
        <ol key={`ol-${blockKey++}`} className="space-y-1.5 pl-1 my-2">
          {orderedItems.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-[#59483F]"
            >
              <span className="font-editorial text-[16px] font-semibold text-[#9C5661] shrink-0 leading-[1.45] tabular-nums">
                {i + 1}.
              </span>
              <span className="flex-1">{renderInline(item, `ol-${blockKey}-${i}`)}</span>
            </li>
          ))}
        </ol>
      );
      orderedItems = [];
    }
  };

  const flushTable = () => {
    if (tableLines.length === 0) return;
    const validRows = tableLines.filter((l) => l.includes('|'));
    tableLines = [];

    if (validRows.length < 2) {
      for (const fallback of validRows) {
        blocks.push(
          <p key={`tp-${blockKey++}`} className="text-[14.5px] leading-[1.7] text-[#59483F]">
            {renderInline(fallback, `tp-${blockKey}`)}
          </p>
        );
      }
      return;
    }

    const headerRow = parseTableRow(validRows[0]);
    const bodyStart = isSeparatorRow(validRows[1]) ? 2 : 1;
    const bodyRows = validRows
      .slice(bodyStart)
      .filter((r) => !isSeparatorRow(r))
      .map(parseTableRow);

    if (bodyRows.length === 0) return;

    blocks.push(
      <div
        key={`tbl-${blockKey++}`}
        className="my-3 w-full overflow-x-auto rounded-2xl border border-[#E6D6BC] bg-[#FFFDF8]"
      >
        <table className="w-full border-collapse text-left min-w-[460px]">
          <thead>
            <tr className="bg-[#F3E9D9]/80 border-b border-[#DFCAAA]">
              {headerRow.map((cell, ci) => (
                <th
                  key={ci}
                  className="px-4 py-3 font-editorial text-[16px] font-semibold text-[#59483F] whitespace-nowrap"
                >
                  {renderInline(cell, `th-${blockKey}-${ci}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE3D2]">
            {bodyRows.map((row, ri) => (
              <tr
                key={ri}
                className={ri % 2 === 1 ? 'bg-[#FCF8F0]/75' : 'bg-[#FFFFFF]'}
              >
                {headerRow.map((_, ci) => {
                  const cellText = row[ci] ?? '';
                  return (
                    <td
                      key={ci}
                      className={`px-4 py-3 text-[13.5px] leading-relaxed align-top ${
                        ci === 0
                          ? 'font-medium text-[#59483F] bg-[#F8E8E8]/22'
                          : 'text-[#635147]'
                      }`}
                    >
                      {renderInline(cellText, `td-${blockKey}-${ri}-${ci}`)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushLists();
      flushTable();
      continue;
    }

    if (line.includes('|') && (line.startsWith('|') || line.split('|').length >= 3)) {
      flushLists();
      tableLines.push(line);
      continue;
    } else if (tableLines.length > 0) {
      flushTable();
    }

    if (/^---+$/.test(line)) {
      flushLists();
      blocks.push(<hr key={`hr-${blockKey++}`} className="my-3 border-[#EFE3D2]" />);
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushLists();
      blocks.push(
        <h4
          key={`h-${blockKey++}`}
          className="font-editorial text-[21px] font-semibold text-[#59483F] pt-2 pb-0.5 leading-snug"
        >
          {renderInline(headingMatch[2], `h-${blockKey}`)}
        </h4>
      );
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      if (orderedItems.length > 0) flushLists();
      listItems.push(bulletMatch[1]);
      continue;
    }

    const orderedMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (orderedMatch) {
      if (listItems.length > 0) flushLists();
      orderedItems.push(orderedMatch[1]);
      continue;
    }

    flushLists();
    blocks.push(
      <p key={`p-${blockKey++}`} className="text-[14.5px] leading-[1.7] text-[#59483F]">
        {renderInline(line, `p-${blockKey}`)}
      </p>
    );
  }

  flushLists();
  flushTable();

  return (
    <div className="space-y-3.5">
      {blocks.length > 0 && <div className="space-y-2.5">{blocks}</div>}

      {isPartialBlock && (
        <div className="text-[12px] text-[#8A766B] italic pt-1">
          Curating verified product cards…
        </div>
      )}

      {catalogProducts.length > 0 && (
        <div className="pt-2">
          <p className="mb-2.5 text-[11.5px] tracking-[0.1em] text-[#8A766B]">
            Recommended Pieces · Verified Catalog
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {catalogProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={(item) => {
                  if (onViewProduct) {
                    onViewProduct(item);
                  }
                }}
                onCompareProduct={
                  onQuickAsk
                    ? (item) =>
                        onQuickAsk(
                          `Compare the ${item.brand} ${item.name} with its closest luxury alternative in a clear comparison table.`
                        )
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
