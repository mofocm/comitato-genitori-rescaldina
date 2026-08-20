"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: [string, string][];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  // Lasciamo il primo aperto di default per invitare alla lettura
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((current) => (current === idx ? null : idx));
  };

  return (
    <div className="faq-accordion">
      {items.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-btn-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div
            key={question}
            className={`faq-accordion__item ${isOpen ? "faq-accordion__item--open" : ""}`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="faq-accordion__trigger"
                onClick={() => toggle(index)}
              >
                <span className="faq-accordion__title">{question}</span>
                <span className="faq-accordion__icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-accordion__panel"
              hidden={!isOpen}
            >
              <p className="faq-accordion__answer">{answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
