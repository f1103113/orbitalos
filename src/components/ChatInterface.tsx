import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, GraduationCap, RefreshCw } from "lucide-react";
import { ChatMessage } from "../types";
import { translations, Language } from "../data/translations";

interface ChatInterfaceProps {
  language: Language;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isSending: boolean;
  onClearHistory: () => void;
}

// Lightweight custom markdown parser to render beautiful rich formatting instantly without complex external layers
const CustomMarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split("\n");
  let inList = false;
  const renderedElements: React.ReactNode[] = [];

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Headers
    if (trimmed.startsWith("###")) {
      flushList();
      renderedElements.push(
        <h4 key={`h3-${index}`} className="text-sm font-semibold tracking-wide text-amber-300 mt-3 mb-1 font-sans">
          {trimmed.replace(/^###\s*/, "")}
        </h4>
      );
      return;
    }
    if (trimmed.startsWith("##")) {
      flushList();
      renderedElements.push(
        <h3 key={`h2-${index}`} className="text-base font-bold text-sky-300 mt-4 mb-2 font-sans border-b border-white/5 pb-1">
          {trimmed.replace(/^##\s*/, "")}
        </h3>
      );
      return;
    }
    if (trimmed.startsWith("#")) {
      flushList();
      renderedElements.push(
        <h2 key={`h1-${index}`} className="text-lg font-extrabold text-white mt-5 mb-2 font-sans">
          {trimmed.replace(/^#\s*/, "")}
        </h2>
      );
      return;
    }

    // Bullet points / Lists
    if (trimmed.startsWith("*") || trimmed.startsWith("-")) {
      if (!inList) {
        inList = true;
      }
      const listContent = trimmed.replace(/^[\*\-]\s*/, "");
      renderedElements.push(
        <li key={`li-${index}`} className="list-disc ml-5 text-xs text-slate-200 leading-relaxed py-0.5 pl-1">
          {renderInlineFormatting(listContent)}
        </li>
      );
      return;
    }

    // Numbered lists
    if (/^\d+\.\s/.test(trimmed)) {
      if (!inList) {
        inList = true;
      }
      const listContent = trimmed.replace(/^\d+\.\s*/, "");
      renderedElements.push(
        <li key={`num-li-${index}`} className="list-decimal ml-5 text-xs text-slate-200 leading-relaxed py-0.5 pl-1">
          {renderInlineFormatting(listContent)}
        </li>
      );
      return;
    }

    // Default paragraph
    if (trimmed === "") {
      flushList();
      renderedElements.push(<div key={`br-${index}`} className="h-2" />);
      return;
    }

    // Flush active list if line is just normal paragraph
    flushList();
    renderedElements.push(
      <p key={`p-${index}`} className="text-xs text-slate-200 leading-relaxed mb-1.5 font-sans">
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });

  function flushList() {
    if (inList) {
      inList = false;
    }
  }

  // Parse inline bold syntax (e.g. **text**)
  function renderInlineFormatting(inputText: string): React.ReactNode {
    const parts = inputText.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-amber-200 font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      
      // Secondary check for inline math $equation$ or simple highlighting
      const mathParts = part.split(/(\$.*?\$)/g);
      return mathParts.map((subPart, j) => {
        if (subPart.startsWith("$") && subPart.endsWith("$")) {
          return (
            <code key={`${i}-${j}`} className="bg-slate-900 px-1 py-0.5 rounded text-sky-300 font-mono text-[11px] border border-white/5">
              {subPart.slice(1, -1)}
            </code>
          );
        }
        return subPart;
      });
    });
  }

  return <div className="space-y-1">{renderedElements}</div>;
};

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  language,
  messages,
  onSendMessage,
  isSending,
  onClearHistory,
}) => {
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;
    onSendMessage(inputValue.trim());
    setInputValue("");
  };

  // Keep chat scrolled down on new arrivals
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const t = translations[language];

  return (
    <div id="ai-space-guide" className="w-full flex flex-col h-[520px] rounded-2xl border border-fuchsia-500/30 hover:border-fuchsia-400/50 bg-[#0f172a]/80 backdrop-blur-md overflow-hidden shadow-[0_0_30px_rgba(217,70,239,0.15)] hover:shadow-[0_0_40px_rgba(217,70,239,0.25)] transition-all duration-300">
      {/* HEADER BAR INSPIRED BY IMMERSIVE ASTRO-AI PANEL */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-fuchsia-500/20 bg-fuchsia-500/5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ec4899] shadow-[0_0_12px_#ec4899] animate-pulse" />
        <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-pink-400 to-cyan-400 tracking-wider font-mono">{t.chatHeader}</span>
        <span className="text-[10px] text-cyan-400/80 font-mono font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 ml-auto select-none">GEMINI_FLASH_V1.5</span>
        <button
          onClick={onClearHistory}
          disabled={messages.length === 0}
          title="Clear Chat Logs"
          className="ml-3 text-[9px] font-mono text-fuchsia-300 hover:text-white transition bg-fuchsia-500/10 hover:bg-fuchsia-500/20 border border-fuchsia-500/30 px-2.5 py-1 rounded disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer font-bold"
        >
          {t.chatReset}
        </button>
      </div>

      {/* CHAT LOGS */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 bg-slate-950/40 rounded-xl border border-dashed border-fuchsia-500/25 shadow-inner">
            <div className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 mb-2 font-mono tracking-wider">{t.chatWelcomeTitle}</div>
            <p className="text-[10px] text-slate-400 max-w-sm mb-4 leading-relaxed">
              {t.chatWelcomeSubtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-sm">
              {t.chatSuggestions.map((p, ix) => (
                <button
                  key={ix}
                  onClick={() => onSendMessage(p)}
                  className="text-[10px] text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 hover:border-cyan-400 focus:outline-none px-3 py-1.5 rounded transition-all text-center font-mono shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                >
                  "{p}"
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex leading-relaxed ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 text-xs shadow-md ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-[#000] rounded-2xl rounded-tr-none font-semibold text-[13px] shadow-[0_4px_15px_rgba(56,189,248,0.3)]"
                    : "bg-[#0c101b]/90 text-slate-100 rounded-2xl rounded-tl-none border border-fuchsia-500/20"
                }`}
              >
                {msg.role === "user" ? (
                  <p className="whitespace-pre-wrap font-sans">{msg.text}</p>
                ) : (
                  <CustomMarkdownRenderer text={msg.text} />
                )}
                <span className={`block mt-1.5 text-[8px] font-mono opacity-50 ${msg.role === "user" ? "text-right text-slate-800" : "text-left text-slate-400"}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))
        )}

        {/* TYPING/SENDING INDICATOR */}
        {isSending && (
          <div className="flex gap-3 flex-row items-center justify-start">
            <div className="flex items-center gap-1 bg-[#0c101b]/90 border border-fuchsia-500/20 rounded-2xl rounded-tl-none px-4 py-3">
              <span className="block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.3s]"></span>
              <span className="block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:-0.15s]"></span>
              <span className="block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce"></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* INPUT FORM WITH BLACK/BACKGROUND DECOR AND CYAN SEND ACTION */}
      <form onSubmit={handleSubmit} className="p-4 bg-black/40 border-t border-fuchsia-500/20">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isSending}
            placeholder={t.chatInputPlaceholder}
            maxLength={300}
            className="flex-1 bg-[#090d16] border border-fuchsia-500/35 hover:border-fuchsia-400 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 rounded-lg px-4 py-2.5 text-xs text-white placeholder-slate-500 transition-all font-sans shadow-[inset_0_1px_5px_rgba(0,0,0,0.4)]"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isSending}
            className="flex h-10 px-4 items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-slate-950 font-black hover:from-cyan-300 hover:to-fuchsia-400 transition-all text-xs tracking-wider cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] font-bold"
          >
            {t.chatSendBtn}
          </button>
        </div>
      </form>
    </div>
  );
};
