import React from 'react';
import { FOOTER_WASHI_TEXT } from '../data/portfolio';

export default function WashiFooter() {
  return (
    <footer className="subtle-footer-wrap" aria-label="Last updated">
      <span className="subtle-footer-text">{FOOTER_WASHI_TEXT}</span>
    </footer>
  );
}
