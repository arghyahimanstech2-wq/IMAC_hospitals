'use client';

import React from 'react';
import './FaqSection.css';

export default function FaqSection({
  items = [],
  title = 'Frequently asked questions',
  eyebrow = 'FAQ',
  bgClass = 'mist'
}) {
  return (
    <section className={`sec ${bgClass}`}>
      <div className="w" style={{ maxWidth: 860 }}>
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>

        <div>
          {items.map((item, idx) => (
            <details key={idx} className="faq">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
