'use client';

import { useState } from 'react';
import { FAQS } from '@/data';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">
            <span className="dot"></span> FAQ
          </span>
          <h2>Questions, answered</h2>
        </div>
        <div className="faq-list reveal" id="faq-list">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`faq-item ${openIndex === i ? 'open' : ''}`}
              data-i={i}
            >
              <button
                className="faq-q"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {faq.q}
                <svg className="icon">
                  <use href="#i-plus" />
                </svg>
              </button>
              <div
                className="faq-a"
                style={{
                  maxHeight: openIndex === i ? '1000px' : '0px',
                  transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="faq-a-inner">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
