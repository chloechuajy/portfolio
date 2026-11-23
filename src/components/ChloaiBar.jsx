import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const SUGGESTED_CHIPS = [
  'tell me about chloe’s FYP',
  'tell me about chloe’s experience at her last internship',
  'tell me about the crochet app',
];

function getChloaiAnswer(rawQuestion) {
  const q = rawQuestion.toLowerCase();

  if (q.includes('fyp') || q.includes('final year')) {
    return "Chloe is currently a final-year Information Engineering & Media student at NTU (graduating June 2027), exploring projects at the intersection of AI, software engineering, and human-centered UI/UX. Check out her Project Archive inside the notebook for her latest builds like DeciWise (a full-stack AI simulation platform)!";
  }
  if (q.includes('intern') || q.includes('vector') || q.includes('work') || q.includes('experience')) {
    return "At Vector Infotech Pte. Ltd (Jan – Jun 2026), Chloe was a Sales & AI Solutions Intern. She contributed to an internal Python-based RAG chatbot prototype, worked on API integration, Postman testing, and Docker containerisation, and partnered with clients on technical proposals and AI solution decks.";
  }
  if (q.includes('crochet') || q.includes('yarn') || q.includes('clamstank') || q.includes('craft')) {
    return "Outside of code, Chloe runs @clamstank — her crochet account and ongoing digital case study! She's exploring how tactile craft storytelling, handmade drops, and stitch tracking can live inside a warm, playful web & app experience.";
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('code')) {
    return "Chloe works across Python, Java, JavaScript, SQL, React, MongoDB, REST APIs, Docker, RAG/ML, and Figma — plus she holds both the Google Data Analytics and Google UX Design Professional Certificates.";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire')) {
    return `You can reach Chloe anytime at ${PROFILE.email}, or flip to the Contact tab inside her notebook for her GitHub, LinkedIn, and @clamstank crochet links!`;
  }
  if (q.includes('song') || q.includes('music') || q.includes('play')) {
    return "Click 'play' in the top nav (or flip to the Extras tab) to see what's currently on Chloe's desk and her favorite songs on repeat!";
  }

  return "Hi! I'm chloai — Chloe's little notebook assistant. Chloe is a final-year Information Engineering & Media student at NTU who builds at the intersection of code, UI/UX design, and crochet (@clamstank). Ask me about her internship, projects, skills, or crochet work!";
}

export default function ChloaiBar({ showChips = false }) {
  const [question, setQuestion] = useState('');
  const [chloaiReply, setChloaiReply] = useState(null);

  const submitQuestion = (qText) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setChloaiReply({
      question: trimmed,
      answer: getChloaiAnswer(trimmed),
    });
  };

  const handleAskSubmit = (e) => {
    e.preventDefault();
    submitQuestion(question);
  };

  return (
    <section className="figma-chloai" aria-label="Ask chloai">
      {chloaiReply && (
        <div className="chloai-reply-card" role="status">
          <div className="chloai-reply-head">
            <span className="chloai-reply-q">
              <span className="figma-mini-star" aria-hidden="true">
                <img src="/figma/star.png" alt="" draggable={false} />
              </span>
              {chloaiReply.question}
            </span>
            <button
              type="button"
              className="chloai-reply-close"
              onClick={() => setChloaiReply(null)}
              aria-label="Close answer"
            >
              <X size={14} />
            </button>
          </div>
          <p className="chloai-reply-a">{chloaiReply.answer}</p>
        </div>
      )}

      {showChips && (
        <div className="figma-chips">
          {SUGGESTED_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="figma-chip"
              onClick={() => submitQuestion(chip)}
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
          placeholder="Ask chloai (chloe AI) anything"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          aria-label="Ask chloai (chloe AI) anything"
        />
        <button type="submit" className="figma-ask-btn">
          Ask
        </button>
      </form>
    </section>
  );
}
