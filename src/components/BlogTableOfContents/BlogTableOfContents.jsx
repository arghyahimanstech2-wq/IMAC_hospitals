'use client';

import React, { useState } from 'react';
import './BlogTableOfContents.css';
import { IconChevronDown } from '@/components/Icons';

export default function BlogTableOfContents({ items = [] }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!items || items.length === 0) return null;

  return (
    <aside className="blog-toc-card">
      <div
        className="blog-toc-header"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
      >
        <div className="blog-toc-title-wrap">
          <span className="blog-toc-badge">Guide Navigation</span>
          <h3 className="blog-toc-title">Table of Contents</h3>
        </div>
        <button
          type="button"
          className={`blog-toc-toggle-btn ${isOpen ? 'open' : ''}`}
          aria-label={isOpen ? 'Collapse Table of Contents' : 'Expand Table of Contents'}
        >
          <IconChevronDown />
        </button>
      </div>

      {isOpen && (
        <nav className="blog-toc-list-wrap" aria-label="Table of Contents">
          <ol className="blog-toc-list">
            {items.map((item, index) => (
              <li key={item.id || index} className="blog-toc-item">
                <a href={`#${item.id}`} className="blog-toc-link">
                  <span className="blog-toc-num">{index + 1}.</span>
                  <span className="blog-toc-text">{item.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </aside>
  );
}
