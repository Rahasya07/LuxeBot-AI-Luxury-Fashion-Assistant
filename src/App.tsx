import { useEffect, useState } from 'react';
import { CategoryDrawer } from './components/CategoryDrawer';
import { ChatbotPage } from './components/ChatbotPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CATEGORIES } from './data/luxuryData';
import type { CatalogProduct, CategoryId, ChatMessage, ChatSession, PageRoute } from './types';

const STORAGE_KEY = 'luxebot_chat_sessions_v1';

function makeEmptySession(): ChatSession {
  const now = new Date().toISOString();
  return {
    id: `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Consultation',
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

function loadSessions(): ChatSession[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [makeEmptySession()];
    const parsed = JSON.parse(raw) as ChatSession[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // ignore storage read errors
  }
  return [makeEmptySession()];
}

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#/assistant' ? 'assistant' : 'home';
}

export default function App() {
  const [initialState] = useState(() => {
    const initialSessions = loadSessions();
    return {
      sessions: initialSessions,
      activeSessionId: initialSessions[0]?.id ?? '',
    };
  });
  const [currentPage, setCurrentPage] = useState<PageRoute>(readInitialRoute);
  const [sessions, setSessions] = useState<ChatSession[]>(initialState.sessions);
  const [activeSessionId, setActiveSessionId] = useState<string>(
    initialState.activeSessionId
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  // Persist chat history in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore storage quota errors
    }
  }, [sessions]);

  // Sync route with browser hash for back/forward support
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash === '#/assistant' ? 'assistant' : 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Ensure activeSessionId always points to an existing session
  useEffect(() => {
    if (sessions.length === 0) {
      const fresh = makeEmptySession();
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
    } else if (!sessions.some((s) => s.id === activeSessionId)) {
      setActiveSessionId(sessions[0].id);
    }
  }, [sessions, activeSessionId]);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = page === 'assistant' ? '#/assistant' : '#/';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAssistant = (prompt?: string) => {
    if (prompt) {
      setPendingPrompt(prompt);
    }
    navigateTo('assistant');
  };

  const handleOpenCategory = (category: CategoryId) => {
    setSelectedCategoryId(category);
  };

  const handleCreateSession = (): string => {
    const fresh = makeEmptySession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    return fresh.id;
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (remaining.length === 0) {
        const fresh = makeEmptySession();
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (activeSessionId === id) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleUpdateSessionMessages = (
    sessionId: string,
    messages: ChatMessage[],
    title?: string
  ) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              messages,
              title: title ?? s.title,
              updatedAt: new Date().toISOString(),
            }
          : s
      )
    );
  };

  const handleClearActiveConversation = () => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSessionId
          ? {
              ...s,
              title: 'New Consultation',
              messages: [],
              updatedAt: new Date().toISOString(),
            }
          : s
      )
    );
  };

  const handleClearAllHistory = () => {
    const fresh = makeEmptySession();
    setSessions([fresh]);
    setActiveSessionId(fresh.id);
  };

  const selectedCategory =
    CATEGORIES.find((c) => c.id === selectedCategoryId) ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#59483F]">
      <Navbar
        currentPage={currentPage}
        onNavigateHome={() => navigateTo('home')}
        onOpenCategory={handleOpenCategory}
        onOpenAssistant={() => handleOpenAssistant()}
      />

      {currentPage === 'home' ? (
        <>
          <div className="flex-1">
            <HomePage
              onOpenCategory={handleOpenCategory}
              onOpenAssistant={handleOpenAssistant}
            />
          </div>
          <Footer
            onNavigateHome={() => navigateTo('home')}
            onOpenCategory={handleOpenCategory}
            onOpenAssistant={handleOpenAssistant}
          />
        </>
      ) : (
        <div className="flex-1">
          <ChatbotPage
            sessions={sessions}
            activeSessionId={activeSessionId}
            initialPrompt={pendingPrompt}
            onConsumeInitialPrompt={() => setPendingPrompt(null)}
            onSelectSession={setActiveSessionId}
            onCreateSession={handleCreateSession}
            onDeleteSession={handleDeleteSession}
            onUpdateSessionMessages={handleUpdateSessionMessages}
            onClearActiveConversation={handleClearActiveConversation}
            onClearAllHistory={handleClearAllHistory}
            onBackHome={() => navigateTo('home')}
            onViewProduct={(product) => setActiveProduct(product)}
          />
        </div>
      )}

      <CategoryDrawer
        category={selectedCategory}
        onClose={() => setSelectedCategoryId(null)}
        onAskAssistant={(prompt) => handleOpenAssistant(prompt)}
        onViewProduct={(product) => setActiveProduct(product)}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAskAboutProduct={(prompt) => {
          setSelectedCategoryId(null);
          handleOpenAssistant(prompt);
        }}
      />
    </div>
  );
}
