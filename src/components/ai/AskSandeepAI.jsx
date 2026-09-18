import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  RotateCcw, 
  ExternalLink, 
  ChevronDown, 
  ArrowUpRight,
  Copy, 
  Check,
  Volume2,
  VolumeX,
  Code2,
  Briefcase,
  Award,
  UserCheck,
  Mail,
  FileText
} from 'lucide-react';
import { PORTFOLIO_KNOWLEDGE } from '../../data/portfolioKnowledge';
import { processPortfolioQuery } from '../../data/aiEngine';

const CATEGORY_TABS = [
  { label: "Projects", icon: <Code2 className="w-3.5 h-3.5" />, prompt: "What projects has Sandeep built? Give me details." },
  { label: "Tech Stack", icon: <Sparkles className="w-3.5 h-3.5" />, prompt: "What are Sandeep's technical skills and proficiencies?" },
  { label: "Soft Skills", icon: <UserCheck className="w-3.5 h-3.5" />, prompt: "Does Sandeep have good communication skills, leadership, and teamwork?" },
  { label: "Experience", icon: <Briefcase className="w-3.5 h-3.5" />, prompt: "Tell me about Sandeep's work experience, TechHub role, and internships." },
  { label: "Certifications", icon: <Award className="w-3.5 h-3.5" />, prompt: "What certifications and bootcamps has Sandeep completed?" },
  { label: "Contact", icon: <Mail className="w-3.5 h-3.5" />, prompt: "How can I contact Sandeep or hire him?" },
  { label: "Resume", icon: <FileText className="w-3.5 h-3.5" />, prompt: "Where can I view or download Sandeep's resume?" }
];

const SUGGESTIONS = [
  { text: "🗣️ Communication & Leadership", prompt: "Does Sandeep have good communication skills and leadership experience?" },
  { text: "💡 Why hire Sandeep?", prompt: "Why should a company hire Sandeep? What makes him unique?" },
  { text: "💻 Key Projects", prompt: "Tell me about his key projects like Lost & Found, Object Detection, and Movie Booking." },
  { text: "🛡️ Cybersecurity Background", prompt: "What is Sandeep's experience in Cybersecurity and Ethical Hacking?" },
  { text: "🏃 100m Sprint Medalist", prompt: "Tell me about Sandeep's sports achievements and athletics." },
  { text: "📬 Contact & WhatsApp", prompt: "How can I contact Sandeep directly via email or WhatsApp?" }
];

const INITIAL_MESSAGE = {
  id: 'init-1',
  role: 'assistant',
  content: "Hi there! 👋 I'm **Sandeep's AI Assistant**.\n\nAsk me anything about what he builds, his **technical skills**, **communication & leadership**, **experience**, or **contact info**!",
  actions: [
    { label: "💻 Explore Projects", section: "projects" },
    { label: "🛠️ Technical Skills", section: "skills" },
    { label: "📄 View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl }
  ]
};

// Web Audio API synthesized sound effects
function playChime(type = 'send') {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    if (type === 'send') {
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else {
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }
  } catch {
    // Ignore audio permission or browser block
  }
}

const AskSandeepAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [hasUnread, setHasUnread] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isLoading]);

  // Handle closing and clearing the conversation for a fresh chat on next open
  const handleCloseChat = () => {
    setIsOpen(false);
    setTimeout(() => {
      setMessages([INITIAL_MESSAGE]);
      setInputValue('');
    }, 200);
  };

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleCloseChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    if (soundEnabled) playChime('send');

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const payloadMessages = newMessages
        .filter(m => m.id !== 'init-1')
        .map(m => ({ role: m.role, content: m.content }));

      let reply = null;
      let actions = [];

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: payloadMessages })
        });

        if (response.ok) {
          const data = await response.json();
          reply = data.reply;
          actions = data.actions || [];
        }
      } catch (err) {
        console.warn('Network call failed, falling back to local NLP engine:', err);
      }

      // If network is offline or no response, use local semantic engine directly
      if (!reply) {
        const localResult = processPortfolioQuery(text);
        reply = localResult.reply;
        actions = localResult.actions;
      }

      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: reply,
        actions
      };

      setMessages(prev => [...prev, assistantMessage]);
      if (soundEnabled) playChime('receive');
      if (!isOpen) setHasUnread(true);

    } catch (err) {
      console.error('Chat error:', err);
      const fallback = processPortfolioQuery(text);
      setMessages(prev => [
        ...prev,
        {
          id: `fallback-${Date.now()}`,
          role: 'assistant',
          content: fallback.reply,
          actions: fallback.actions
        }
      ]);
      if (soundEnabled) playChime('receive');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInputValue('');
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleActionClick = (action) => {
    if (action.section) {
      const el = document.getElementById(action.section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (window.innerWidth < 640) {
        handleCloseChat();
      }
    } else if (action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
    }
  };

  // Render formatted text with bold, code, links, and paragraphs
  const renderFormattedText = (content) => {
    if (!content) return null;

    const lines = content.split('\n');
    return lines.map((line, idx) => {
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }

      const isBullet = line.trim().startsWith('* ') || line.trim().startsWith('- ');
      const isNumbered = /^\d+\.\s/.test(line.trim());
      
      let cleanLine = line.trim();
      let numberPrefix = '';
      if (isBullet) {
        cleanLine = cleanLine.substring(2);
      } else if (isNumbered) {
        const match = cleanLine.match(/^(\d+\.)\s/);
        numberPrefix = match ? match[1] : '';
        cleanLine = cleanLine.replace(/^\d+\.\s/, '');
      }

      const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
      const tokens = cleanLine.split(tokenRegex);

      const parsedElements = tokens.map((part, pIdx) => {
        if (!part) return null;
        
        // Bold text
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx} className="font-extrabold text-teal-600 dark:text-teal-300">{part.slice(2, -2)}</strong>;
        }
        // Inline code snippet
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={pIdx} className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-teal-600 dark:text-teal-400 font-mono text-xs font-semibold">
              {part.slice(1, -1)}
            </code>
          );
        }
        // Markdown links
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          return (
            <a 
              key={pIdx} 
              href={linkMatch[2]} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-teal-500 hover:text-teal-600 dark:hover:text-teal-400 underline font-semibold inline-flex items-center gap-0.5"
            >
              {linkMatch[1]}
              <ArrowUpRight className="w-3 h-3" />
            </a>
          );
        }

        return <span key={pIdx}>{part}</span>;
      });

      if (isBullet) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1 text-sm">
            <span className="text-teal-500 mt-0.5 font-black text-base leading-none">•</span>
            <div className="flex-1 leading-relaxed">{parsedElements}</div>
          </div>
        );
      }

      if (isNumbered) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1 text-sm">
            <span className="text-teal-500 font-bold text-xs mt-0.5 px-1.5 py-0.5 rounded bg-teal-500/10 border border-teal-500/20">{numberPrefix}</span>
            <div className="flex-1 leading-relaxed">{parsedElements}</div>
          </div>
        );
      }

      return (
        <p key={idx} className="text-sm leading-relaxed mb-1.5 last:mb-0">
          {parsedElements}
        </p>
      );
    });
  };

  return (
    <>
      {/* ── Floating Launcher Button ── */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(true)}
              className="cursor-pointer group hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-full glass border border-teal-500/40 shadow-xl hover:shadow-teal-500/20 transition-all duration-300 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-teal-500 transition-colors">
                Ask Sandeep AI
              </span>
              <Sparkles className="w-3.5 h-3.5 text-teal-500 group-hover:rotate-12 transition-transform" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            if (isOpen) {
              handleCloseChat();
            } else {
              setIsOpen(true);
            }
          }}
          className={`relative p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center ${
            isOpen 
              ? 'bg-slate-800 text-slate-200 border border-slate-700' 
              : 'bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-teal-500/30 ring-4 ring-teal-500/20 hover:shadow-teal-500/50'
          }`}
          aria-label={isOpen ? "Close Ask Sandeep AI" : "Open Ask Sandeep AI Assistant"}
        >
          {hasUnread && !isOpen && (
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-rose-500 border-2 border-slate-900 rounded-full animate-bounce" />
          )}
          {isOpen ? (
            <ChevronDown className="w-6 h-6 transition-transform" />
          ) : (
            <Bot className="w-6 h-6 animate-pulse-slow" />
          )}
        </motion.button>
      </div>

      {/* ── Chat Window Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-x-3 bottom-20 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[440px] max-h-[85vh] sm:max-h-[660px] h-[620px] z-50 rounded-3xl overflow-hidden glass border border-slate-200/80 dark:border-slate-800/80 shadow-2xl flex flex-col backdrop-blur-xl bg-white/95 dark:bg-slate-900/95 text-slate-800 dark:text-slate-100"
          >
            {/* Header */}
            <div className="p-4 sm:px-5 py-3.5 border-b border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold tracking-tight">Ask Sandeep AI</h3>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
                      GPT-4o + Semantic
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    Portfolio Assistant • Online
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
                  title={soundEnabled ? "Mute sounds" : "Enable sounds"}
                  aria-label="Toggle Sound"
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-teal-500" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleReset}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
                  title="Reset conversation"
                  aria-label="Reset conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCloseChat}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
                  title="Close chat"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Topic Switcher Bar */}
            <div className="px-3 py-2 border-b border-slate-200/40 dark:border-slate-800/40 bg-slate-100/50 dark:bg-slate-800/30 flex gap-1.5 overflow-x-auto no-scrollbar">
              {CATEGORY_TABS.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(tab.prompt)}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-all flex-shrink-0 shadow-2xs hover:scale-102"
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-sm scroll-smooth">
              {messages.map((msg) => {
                const isAssistant = msg.role === 'assistant';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                  >
                    <div className="flex items-end gap-2 max-w-[90%]">
                      {isAssistant && (
                        <div className="w-6 h-6 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-500 flex-shrink-0 mb-1">
                          <Bot className="w-3.5 h-3.5" />
                        </div>
                      )}

                      <div
                        className={`p-3.5 rounded-2xl relative group ${
                          isAssistant
                            ? 'bg-slate-100/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200/60 dark:border-slate-700/50 shadow-sm'
                            : 'bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-br-sm shadow-md shadow-teal-500/20'
                        }`}
                      >
                        {renderFormattedText(msg.content)}

                        {isAssistant && (
                          <button
                            onClick={() => handleCopy(msg.id, msg.content)}
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 transition-opacity"
                            title="Copy text"
                          >
                            {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Contextual Action Buttons */}
                    {isAssistant && msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2 ml-8">
                        {msg.actions.map((act, aIdx) => (
                          <button
                            key={aIdx}
                            onClick={() => handleActionClick(act)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30 transition-all hover:scale-105 shadow-sm"
                          >
                            <span>{act.label}</span>
                            {act.url && <ExternalLink className="w-3 h-3" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Typing / Loading Indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 ml-1"
                >
                  <div className="w-6 h-6 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-500 flex-shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="px-4 py-2.5 rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/50 flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Question Chips */}
            {messages.length <= 4 && (
              <div className="px-4 py-2 border-t border-slate-200/40 dark:border-slate-800/40 bg-slate-50/40 dark:bg-slate-900/40">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                  Popular Questions
                </p>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {SUGGESTIONS.map((item, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => handleSend(item.prompt)}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-400 hover:text-teal-600 dark:hover:text-teal-400 transition-all shadow-2xs flex-shrink-0 disabled:opacity-50"
                    >
                      {item.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 sm:p-4 border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/80 dark:bg-slate-900/80 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about projects, communication, skills..."
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500 text-xs sm:text-sm font-medium transition-all"
              />

              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white shadow-md shadow-teal-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AskSandeepAI;
