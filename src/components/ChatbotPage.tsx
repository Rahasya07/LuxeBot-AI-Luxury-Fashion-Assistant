import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  History,
  MessageSquarePlus,
  RotateCcw,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../data/luxuryData';
import { ConciergeToolbar } from './ConciergeToolbar';
import { LuxeLogo } from './LuxeLogo';
import { RichMessage } from './RichMessage';
import type { CatalogProduct, ChatMessage, ChatSession, PromptCategory } from '../types';

interface ChatbotPageProps {
  sessions: ChatSession[];
  activeSessionId: string;
  initialPrompt: string | null;
  onConsumeInitialPrompt: () => void;
  onSelectSession: (id: string) => void;
  onCreateSession: () => string;
  onDeleteSession: (id: string) => void;
  onUpdateSessionMessages: (sessionId: string, messages: ChatMessage[], title?: string) => void;
  onClearActiveConversation: () => void;
  onClearAllHistory: () => void;
  onBackHome: () => void;
  onViewProduct: (product: CatalogProduct) => void;
}

const PROMPT_TABS: Array<{ id: PromptCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'bags', label: 'Bags' },
  { id: 'compare', label: 'Compare' },
  { id: 'budget', label: 'Budget (₹)' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'perfumes', label: 'Perfumes' },
];

function createId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function formatSessionDate(iso: string): string {
  try {
    const d = new Date(iso);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    if (isToday) {
      return `Today · ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

function deriveTitle(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return 'New Consultation';
  return clean.length > 40 ? `${clean.slice(0, 38)}…` : clean;
}

export function ChatbotPage({
  sessions,
  activeSessionId,
  initialPrompt,
  onConsumeInitialPrompt,
  onSelectSession,
  onCreateSession,
  onDeleteSession,
  onUpdateSessionMessages,
  onClearActiveConversation,
  onClearAllHistory,
  onBackHome,
  onViewProduct,
}: ChatbotPageProps) {
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [activeTab, setActiveTab] = useState<PromptCategory>('all');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const consumedPromptRef = useRef<string | null>(null);

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? null;
  const messages = activeSession?.messages ?? [];

  const filteredPrompts =
    activeTab === 'all'
      ? SUGGESTED_PROMPTS
      : SUGGESTED_PROMPTS.filter((p) => p.category === activeTab);

  // Auto-scroll smoothly when messages grow
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isStreaming]);

  // Auto-size textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 150)}px`;
  }, [input]);

  // Clean up any in-flight stream on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Reset inline confirm badges when switching threads
  useEffect(() => {
    setConfirmClear(false);
    setLastFailedPrompt(null);
  }, [activeSessionId]);

  const sendMessage = async (textOverride?: string, targetSessionId?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isStreaming) return;

    const sessionId = targetSessionId ?? activeSession?.id ?? onCreateSession();
    const currentSession = sessions.find((s) => s.id === sessionId);
    const priorMessages = (currentSession?.messages ?? []).filter((m) => !m.error);

    setInput('');
    setConfirmClear(false);
    setLastFailedPrompt(null);

    const userMsg: ChatMessage = {
      id: createId('u'),
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const assistantId = createId('a');
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
    };

    const nextTitle =
      priorMessages.length === 0 ? deriveTitle(trimmed) : currentSession?.title;
    const baseMessages = [...priorMessages, userMsg];
    onUpdateSessionMessages(sessionId, [...baseMessages, assistantMsg], nextTitle);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsStreaming(true);

    let accumulated = '';
    let encounteredError = false;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: baseMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errorMessage =
          'LUXEBOT could not reach the salon concierge right now. Please try again.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) errorMessage = errJson.error;
        } catch {
          // keep fallback message
        }
        throw new Error(errorMessage);
      }

      if (!response.body) {
        throw new Error('Unable to read response stream from LUXEBOT.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith('data:')) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr) continue;

          try {
            const payload = JSON.parse(payloadStr) as {
              type?: string;
              text?: string;
              message?: string;
            };

            if (payload.type === 'delta' && payload.text) {
              accumulated += payload.text;
              onUpdateSessionMessages(
                sessionId,
                [
                  ...baseMessages,
                  {
                    ...assistantMsg,
                    content: accumulated,
                  },
                ],
                nextTitle
              );
            } else if (payload.type === 'error') {
              encounteredError = true;
              const errMsg =
                payload.message ||
                'LUXEBOT encountered an issue while replying. Please try again.';
              setLastFailedPrompt(trimmed);
              onUpdateSessionMessages(
                sessionId,
                [
                  ...baseMessages,
                  {
                    ...assistantMsg,
                    content: errMsg,
                    error: true,
                  },
                ],
                nextTitle
              );
            }
          } catch {
            // ignore partial JSON frames
          }
        }
      }

      if (!encounteredError && !accumulated.trim()) {
        setLastFailedPrompt(trimmed);
        onUpdateSessionMessages(
          sessionId,
          [
            ...baseMessages,
            {
              ...assistantMsg,
              content:
                'I received an empty response this moment. Please try asking your question once more.',
              error: true,
            },
          ],
          nextTitle
        );
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        if (accumulated.trim()) {
          onUpdateSessionMessages(
            sessionId,
            [
              ...baseMessages,
              {
                ...assistantMsg,
                content: accumulated,
              },
            ],
            nextTitle
          );
        } else {
          onUpdateSessionMessages(sessionId, baseMessages, nextTitle);
        }
      } else {
        const rawMsg = err instanceof Error ? err.message : '';
        const message =
          rawMsg && !/failed to fetch|networkerror/i.test(rawMsg)
            ? rawMsg
            : 'LUXEBOT could not reach the salon concierge service. Please check your internet connection and try again.';
        setLastFailedPrompt(trimmed);
        onUpdateSessionMessages(
          sessionId,
          [
            ...baseMessages,
            {
              ...assistantMsg,
              content: message,
              error: true,
            },
          ],
          nextTitle
        );
      }
    } finally {
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  };

  // Trigger handoff prompt sent from homepage, category drawer, or featured maison
  useEffect(() => {
    if (!initialPrompt || initialPrompt === consumedPromptRef.current) return;
    consumedPromptRef.current = initialPrompt;
    onConsumeInitialPrompt();

    const newSessionId = onCreateSession();
    void sendMessage(initialPrompt, newSessionId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleStop = () => {
    abortControllerRef.current?.abort();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const handleNewChat = () => {
    if (isStreaming) handleStop();
    onCreateSession();
    setHistoryOpen(false);
    setConfirmClear(false);
    setLastFailedPrompt(null);
    textareaRef.current?.focus();
  };

  const handleClearCurrent = () => {
    if (isStreaming) handleStop();
    onClearActiveConversation();
    setConfirmClear(false);
    setLastFailedPrompt(null);
  };

  const historySidebarContent = (
    <div className="flex flex-col h-full bg-[#FCF8F0] text-[#59483F]">
      <div className="p-5 border-b border-[#E8D9C3]">
        <div className="flex items-center justify-between">
          <span className="font-editorial text-[22px] font-medium text-[#59483F]">
            Chat History
          </span>
          <button
            type="button"
            onClick={() => setHistoryOpen(false)}
            aria-label="Close chat history"
            className="lg:hidden w-9 h-9 rounded-full border border-[#E5D4BA] inline-flex items-center justify-center text-[#59483F] hover:bg-[#F3E9D9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={handleNewChat}
          className="mt-4 w-full py-2.5 px-4 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[13px] font-medium tracking-[0.03em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <MessageSquarePlus className="w-4 h-4" />
          New Conversation
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {sessions.length === 0 ? (
          <p className="p-4 text-[13px] text-[#78665C] text-center">
            Your saved consultations will appear here.
          </p>
        ) : (
          sessions.map((session) => {
            const isActive = session.id === activeSession?.id;
            const lastMsg = session.messages[session.messages.length - 1];
            return (
              <div
                key={session.id}
                className={`group flex items-start gap-2 rounded-xl p-3 transition-all duration-150 border cursor-pointer ${
                  isActive
                    ? 'bg-[#FFFFFF] border-[#D6B879] shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-[#FFFDF8]/80 hover:border-[#E8D9C3]'
                }`}
                onClick={() => {
                  if (isStreaming) handleStop();
                  onSelectSession(session.id);
                  setHistoryOpen(false);
                }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-medium text-[#59483F] truncate">
                    {session.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[#8A766B] truncate">
                    {lastMsg
                      ? `${formatSessionDate(session.updatedAt)} · ${session.messages.length} msgs`
                      : `${formatSessionDate(session.createdAt)} · Empty`}
                  </p>
                </div>
                {sessions.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Delete conversation ${session.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    className="opacity-70 lg:opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-[#8A766B] hover:text-[#9C5661] hover:bg-[#F8E8E8] transition-all cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Sidebar footer */}
      <div className="p-4 border-t border-[#E8D9C3] space-y-2.5">
        {!confirmClearAll ? (
          <button
            type="button"
            onClick={() => setConfirmClearAll(true)}
            className="w-full py-2 px-3 rounded-full border border-[#E2D1B8] text-[12.5px] text-[#78665C] hover:text-[#9C5661] hover:border-[#D9A7AF] hover:bg-[#FCF3F3] transition-colors cursor-pointer"
          >
            Clear All History
          </button>
        ) : (
          <div className="rounded-xl bg-[#FFFFFF] border border-[#E8D2D2] p-3 text-center space-y-2">
            <p className="text-[12px] text-[#59483F]">Remove all saved conversations?</p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isStreaming) handleStop();
                  onClearAllHistory();
                  setConfirmClearAll(false);
                }}
                className="px-3 py-1 rounded-full bg-[#B76E79] text-[#FFFDF8] text-[12px] font-medium hover:bg-[#9C5661] cursor-pointer"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearAll(false)}
                className="px-3 py-1 rounded-full border border-[#E2D1B8] text-[#59483F] text-[12px] hover:bg-[#F3E9D9]/50 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onBackHome}
          className="w-full py-2 px-3 text-[12.5px] text-[#78665C] hover:text-[#59483F] inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Boutique Home
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative flex w-full min-h-[calc(100vh-72px)] bg-[#FFFDF8]">
      {/* Desktop Chat History Sidebar */}
      <aside className="hidden lg:block w-[290px] xl:w-[310px] shrink-0 border-r border-[#E8D9C3] h-[calc(100vh-72px)] sticky top-[72px]">
        {historySidebarContent}
      </aside>

      {/* Mobile / Tablet Slide-over Chat History Drawer */}
      {historyOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-[#59483F]/28 backdrop-blur-[2px]"
            onClick={() => setHistoryOpen(false)}
          />
          <aside className="relative z-10 w-[300px] max-w-[85vw] h-full border-r border-[#E8D9C3] shadow-2xl animate-soft-fade">
            {historySidebarContent}
          </aside>
        </div>
      )}

      {/* Main Consultation Area */}
      <section className="flex-1 flex flex-col min-w-0 h-[calc(100vh-72px)]">
        {/* Salon Sub-header */}
        <div className="px-4 sm:px-7 py-3.5 bg-[#FFFDF8]/95 border-b border-[#EFE3D2] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              aria-label="Open chat history"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E8D9C3] text-[#59483F] hover:bg-[#F3E9D9]/60 cursor-pointer shrink-0"
            >
              <History className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-editorial text-[22px] sm:text-[24px] font-medium text-[#59483F] truncate leading-tight">
                {activeSession?.title || 'LUXEBOT Concierge'}
              </h1>
              <p className="text-[11.5px] text-[#8A766B] truncate">
                Personal Fashion &amp; Beauty AI Assistant · Where Luxury Meets Intelligence
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleNewChat}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E4D3B9] bg-[#FFFFFF] hover:bg-[#F3E9D9]/60 text-[12.5px] font-medium text-[#59483F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageSquarePlus className="w-3.5 h-3.5 text-[#9C5661]" />
              New Chat
            </button>

            {messages.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E8D3D3] bg-[#FFFDF8] hover:bg-[#FCF3F3] text-[12.5px] font-medium text-[#9C5661] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear Conversation</span>
                <span className="sm:hidden">Clear</span>
              </button>
            )}

            {confirmClear && (
              <div className="flex items-center gap-1.5 bg-[#FCF3F3] border border-[#E8D3D3] rounded-full px-2.5 py-1">
                <span className="text-[12px] text-[#59483F] hidden sm:inline">Clear?</span>
                <button
                  type="button"
                  onClick={handleClearCurrent}
                  className="px-2.5 py-1 rounded-full bg-[#B76E79] text-[#FFFDF8] text-[11.5px] font-medium hover:bg-[#9C5661] cursor-pointer whitespace-nowrap"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2.5 py-1 rounded-full text-[#6E5C52] text-[11.5px] hover:bg-[#FFFFFF] cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Scrollable Message Thread */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-7 py-6 sm:py-8">
          <div className="mx-auto max-w-[820px] space-y-6">
            {messages.length === 0 ? (
              /* Welcome Card & Suggested Questions */
              <div className="animate-soft-fade space-y-8">
                <div className="rounded-[26px] bg-[#FFFFFF] border border-[#E8D9C3] p-7 sm:p-10 text-center luxe-card-shadow">
                  <div className="flex justify-center">
                    <LuxeLogo size="md" />
                  </div>
                  <h2 className="mt-5 font-editorial text-[clamp(2rem,3.5vw,2.75rem)] font-medium leading-[1.08] text-[#59483F] text-balance">
                    Welcome to Your Private Luxury Salon
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#6E5C52] max-w-xl mx-auto">
                    Ask me about iconic handbags, leather care, undertone-matched makeup,
                    restorative skincare routines, or signature fragrances from the world’s
                    finest houses.
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-4 text-[12px] tracking-[0.08em] text-[#8A766B]">
                    <span>Handbags</span>
                    <span aria-hidden="true" className="text-[#D6B879]">
                      ·
                    </span>
                    <span>Makeup</span>
                    <span aria-hidden="true" className="text-[#D6B879]">
                      ·
                    </span>
                    <span>Beauty</span>
                    <span aria-hidden="true" className="text-[#D6B879]">
                      ·
                    </span>
                    <span>Perfumes</span>
                  </div>
                </div>

                {/* Suggested Questions */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <h3 className="font-editorial text-[24px] font-medium text-[#59483F]">
                      Suggested Questions
                    </h3>
                    <div className="flex items-center gap-1 p-1 rounded-full bg-[#F3E9D9]/70 border border-[#E7D8C0] overflow-x-auto">
                      {PROMPT_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            activeTab === tab.id
                              ? 'bg-[#FFFFFF] text-[#59483F] shadow-sm'
                              : 'text-[#78665C] hover:text-[#59483F]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {filteredPrompts.map((prompt) => (
                      <button
                        key={prompt.id}
                        type="button"
                        onClick={() => void sendMessage(prompt.question)}
                        className="group text-left rounded-2xl bg-[#FFFFFF] border border-[#E8D9C3] hover:border-[#B76E79] p-5 transition-all duration-200 hover:-translate-y-0.5 luxe-card-shadow cursor-pointer flex flex-col gap-1.5"
                      >
                        <span className="text-[12px] font-medium text-[#9C5661]">
                          {prompt.label}
                        </span>
                        <span className="text-[14px] leading-relaxed text-[#59483F] group-hover:text-[#46372F]">
                          {prompt.question}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Active Message Bubbles */
              messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isEmptyStreaming =
                  !isUser && isStreaming && !msg.content && !msg.error;

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 animate-soft-fade ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isUser && (
                      <div className="w-9 h-9 rounded-full bg-[#F3E9D9] border border-[#DFCAAA] flex items-center justify-center shrink-0 mt-0.5">
                        <span className="font-editorial text-[16px] font-semibold text-[#9C5661]">
                          L
                        </span>
                      </div>
                    )}

                    <div
                      className={`max-w-[88%] sm:max-w-[80%] flex flex-col ${
                        isUser ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-5 py-4 ${
                          isUser
                            ? 'rounded-tr-sm bg-[#F8E8E8] border border-[#EDD6D6] text-[#59483F]'
                            : msg.error
                              ? 'rounded-tl-sm bg-[#FCF3F3] border border-[#DDAEB6] text-[#59483F]'
                              : 'rounded-tl-sm bg-[#FFFFFF] border border-[#E8D9C3] text-[#59483F] luxe-card-shadow'
                        }`}
                      >
                        {isUser ? (
                          <p className="text-[14.5px] leading-[1.68] whitespace-pre-wrap">
                            {msg.content}
                          </p>
                        ) : isEmptyStreaming ? (
                          <div
                            className="flex items-center gap-1.5 py-1.5 px-1"
                            aria-label="LUXEBOT is composing a reply"
                          >
                            <span className="w-2 h-2 rounded-full bg-[#B76E79] typing-dot" />
                            <span className="w-2 h-2 rounded-full bg-[#D6B879] typing-dot" />
                            <span className="w-2 h-2 rounded-full bg-[#B76E79] typing-dot" />
                          </div>
                        ) : (
                          <RichMessage
                            content={msg.content}
                            onQuickAsk={(prompt) => void sendMessage(prompt)}
                            onViewProduct={onViewProduct}
                          />
                        )}

                        {msg.error && lastFailedPrompt && (
                          <button
                            type="button"
                            onClick={() => void sendMessage(lastFailedPrompt)}
                            className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B76E79] hover:bg-[#9C5661] text-[#FFFDF8] text-[12.5px] font-medium transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Retry
                          </button>
                        )}
                      </div>
                      <span className="mt-1.5 px-1 text-[11px] text-[#8F7B70] tabular-nums">
                        {isUser ? 'You' : 'LUXEBOT'} · {formatTime(msg.timestamp)}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Bottom Composer & Interactive Luxury Tools */}
        <div className="px-4 sm:px-7 py-3.5 bg-gradient-to-t from-[#FFFDF8] via-[#FFFDF8] to-[#FFFDF8]/85 border-t border-[#EFE3D2] shrink-0">
          <div className="mx-auto max-w-[820px]">
            <ConciergeToolbar
              disabled={isStreaming}
              onSubmitPrompt={(prompt) => void sendMessage(prompt)}
            />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage();
              }}
              className="flex items-end gap-2.5 rounded-[24px] bg-[#FFFFFF] border border-[#E2D1B8] focus-within:border-[#B76E79] focus-within:ring-2 focus-within:ring-[#B76E79]/18 p-2.5 pl-5 transition-all luxe-card-shadow"
            >
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about handbags, makeup shades, skincare rituals, or perfumes…"
                aria-label="Message LUXEBOT"
                className="flex-1 resize-none bg-transparent text-[14.5px] leading-[1.6] text-[#59483F] placeholder:text-[#9A887E] py-2 focus:outline-none max-h-[150px]"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop generating"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F3E9D9] hover:bg-[#E8D9C3] text-[#59483F] text-[13px] font-medium transition-colors cursor-pointer shrink-0 min-h-[42px]"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Stop
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B76E79] hover:bg-[#9C5661] disabled:bg-[#DFC6CA] disabled:cursor-not-allowed text-[#FFFDF8] text-[13.5px] font-medium tracking-[0.02em] transition-colors cursor-pointer shrink-0 min-h-[42px]"
                >
                  <span>Send</span>
                  <ArrowUp className="w-4 h-4" />
                </button>
              )}
            </form>
            <p className="mt-2 text-center text-[11.5px] text-[#8F7B70]">
              Conversations are saved locally in your browser so your style notes remain private.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
