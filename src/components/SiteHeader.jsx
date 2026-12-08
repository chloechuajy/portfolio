import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function SiteHeader({ onLogoClick }) {
  const [emailOpen, setEmailOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const emailWrapRef = useRef(null);
  const dismissTimerRef = useRef(null);

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleEmailClick = async () => {
    setEmailOpen(true);
    await copyEmailToClipboard();
    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    dismissTimerRef.current = setTimeout(() => {
      setEmailOpen(false);
    }, 3600);
  };

  useEffect(() => {
    if (!emailOpen) return;
    const handleOutside = (e) => {
      if (emailWrapRef.current && !emailWrapRef.current.contains(e.target)) {
        setEmailOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setEmailOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [emailOpen]);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  return (
    <header className="figma-header">
      <button
        type="button"
        className="custom-logo-btn"
        onClick={onLogoClick}
        aria-label="Chloe Chua — home"
        title="inspired by my mom's bedframe ✿"
      >
        <img
          src="/assets/chloe-logo.png"
          alt="chloe chua"
          className="custom-logo-img"
          draggable={false}
        />
      </button>

      <nav className="editorial-nav" aria-label="Primary links">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="editorial-nav-link"
        >
          LINKEDIN
        </a>

        <div ref={emailWrapRef} className="editorial-email-wrap">
          <button
            type="button"
            className="editorial-nav-link"
            onClick={handleEmailClick}
            aria-expanded={emailOpen}
          >
            EMAIL
          </button>

          {emailOpen && (
            <div className="email-copy-popover" role="status" aria-live="polite">
              <span className="email-copy-address">
                <Mail size={13} />
                <span>{PROFILE.email}</span>
              </span>
              <button
                type="button"
                className="copy-badge email-copy-btn"
                onClick={copyEmailToClipboard}
              >
                {copied ? (
                  <>
                    <Check size={11} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="editorial-nav-link"
        >
          RESUME
        </a>
      </nav>
    </header>
  );
}
