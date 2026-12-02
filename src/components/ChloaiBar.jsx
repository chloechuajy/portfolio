import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Square, X } from 'lucide-react';

const SUGGESTED_CHIPS = [
  'tell me about chloe’s FYP',
  'tell me about chloe’s experience at her last internship',
  'tell me about the clamstank crochet rebrand',
];

function renderFormattedText(text) {
  if (!text) return null;
  const lines = text.split('\n');

  const formatInline = (line, keyPrefix) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={`${keyPrefix}-b-${idx}`}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={`${keyPrefix}-c-${idx}`} className="chloai-inline-code">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
    });
  };

  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={`br-${i}`} className="chloai-para-gap" />;
    if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      return (
        <div key={`li-${i}`} className="chloai-bullet-line">
          <span className="chloai-bullet-dot" aria-hidden="true">•</span>
          <span>{formatInline(trimmed.slice(2), `li-${i}`)}</span>
        </div>
      );
    }
    return (
      <p key={`p-${i}`} className="chloai-msg-para">
        {formatInline(line, `p-${i}`)}
      </p>
    );
  });
}

export default function ChloaiBar({ showChips = false }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);

  const abortRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current && isOpen) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isExpanded]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const clearChat = () => {
    stopStreaming();
    setMessages([]);
    setIsOpen(false);
  };

  const submitQuestion = async (qText) => {
    const trimmed = qText.trim();
    if (!trimmed || isStreaming) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };
    const assistantId = `a-${Date.now() + 1}`;
    const assistantPlaceholder = {
      id: assistantId,
      role: 'assistant',
      content: '',
      sources: [],
      streaming: true,
    };

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, assistantPlaceholder]);
    setQuestion('');
    setIsOpen(true);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error(`Could not reach chloai (${response.status})`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentEvent = 'message';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() || '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) {
            currentEvent = 'message';
            continue;
          }
          if (line.startsWith('event:')) {
            currentEvent = line.slice(6).trim();
            continue;
          }
          if (!line.startsWith('data:')) continue;

          let payload;
          try {
            payload = JSON.parse(line.slice(5).trim());
          } catch {
            continue;
          }

          if (currentEvent === 'sources') {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, sources: payload.sources || [], mode: payload.mode }
                  : m
              )
            );
          } else if (currentEvent === 'delta' && payload.text) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: m.content + payload.text }
                  : m
              )
            );
          } else if (currentEvent === 'error') {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      content:
                        payload.message ||
                        'Oops — chloai ran into a hiccup. Please try again!',
                      isError: true,
                      streaming: false,
                    }
                  : m
              )
            );
          } else if (currentEvent === 'done') {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, streaming: false } : m
              )
            );
          }
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, streaming: false } : m
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    "Hmm, I couldn't connect to chloai's backend right now. Try again in a moment!",
                  isError: true,
                  streaming: false,
                }
              : m
          )
        );
      }
    } finally {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, streaming: false } : m
        )
      );
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleAskSubmit = (e) => {
    e.preventDefault();
    submitQuestion(question);
  };

  return (
    <section className="figma-chloai" aria-label="Ask chloai">
      {isOpen && messages.length > 0 && (
        <div
          className={`chloai-reply-card chloai-chat-drawer${isExpanded ? ' is-expanded' : ''}`}
          role="region"
          aria-label="chloai conversation"
        >
          <div className="chloai-reply-head">
            <span className="chloai-reply-q">
              <span className="figma-mini-star" aria-hidden="true">
                <img src="/figma/star.png" alt="" draggable={false} />
              </span>
              <span>chloai</span>
              <span className="chloai-status-pill">
                {isStreaming ? 'thinking…' : 'notebook RAG'}
              </span>
            </span>

            <div className="chloai-head-actions">
              <button
                type="button"
                className="chloai-reply-close"
                onClick={() => setIsExpanded((v) => !v)}
                aria-label={isExpanded ? 'Collapse chat' : 'Expand chat'}
                title={isExpanded ? 'Collapse' : 'Expand'}
              >
                {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              </button>
              <button
                type="button"
                className="chloai-reply-close"
                onClick={clearChat}
                aria-label="Clear conversation"
                title="Clear chat"
              >
                <RotateCcw size={13} />
              </button>
              <button
                type="button"
                className="chloai-reply-close"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize chat"
                title="Minimize"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="chloai-thread" ref={scrollRef} aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chloai-turn chloai-turn-${msg.role}${msg.isError ? ' is-error' : ''}`}
              >
                {msg.role === 'user' ? (
                  <div className="chloai-bubble-user">{msg.content}</div>
                ) : (
                  <div className="chloai-bubble-assistant">
                    <div className="chloai-reply-a">
                      {msg.content ? (
                        renderFormattedText(msg.content)
                      ) : (
                        <span className="chloai-thinking-dots" aria-label="Thinking">
                          <span />
                          <span />
                          <span />
                        </span>
                      )}
                      {msg.streaming && msg.content && (
                        <span className="chloai-cursor" aria-hidden="true" />
                      )}
                    </div>

                    {msg.sources?.length > 0 && (
                      <div className="chloai-sources" aria-label="Sources used">
                        <span className="chloai-sources-label">sources</span>
                        {msg.sources.map((s) => (
                          <span key={s.source} className="chloai-source-badge">
                            {s.source}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {!isOpen && messages.length > 0 && (
        <div className="chloai-resume-row">
          <button
            type="button"
            className="chloai-resume-pill"
            onClick={() => setIsOpen(true)}
          >
            <span className="figma-mini-star" aria-hidden="true">
              <img src="/figma/star.png" alt="" draggable={false} />
            </span>
            Resume chat ({Math.ceil(messages.length / 2)})
          </button>
        </div>
      )}

      {showChips && !isOpen && (
        <div className="figma-chips">
          {SUGGESTED_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="figma-chip"
              onClick={() => submitQuestion(chip)}
              disabled={isStreaming}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <form className="figma-ask-bar" onSubmit={handleAskSubmit}>
        <span className="figma-ask-star" aria-hidden="true">
          <img src="/figma/star.png" alt="" draggable={false} />
        </span>
        <input
          type="text"
          className="figma-ask-input"
          placeholder={
            messages.length > 0
              ? 'Ask a follow-up question…'
              : 'Ask chloai (chloe AI) anything'
          }
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          aria-label="Ask chloai (chloe AI) anything"
          disabled={isStreaming}
        />
        {isStreaming ? (
          <button
            type="button"
            className="figma-ask-btn chloai-stop-btn"
            onClick={stopStreaming}
            aria-label="Stop response"
          >
            <Square size={12} fill="currentColor" />
            Stop
          </button>
        ) : (
          <button type="submit" className="figma-ask-btn" disabled={!question.trim()}>
            Ask
          </button>
        )}
      </form>
    </section>
  );
}
