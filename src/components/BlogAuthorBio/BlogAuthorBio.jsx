import React from 'react';
import Image from 'next/image';
import './BlogAuthorBio.css';
import { IconShield, IconHeart } from '@/components/Icons';

export default function BlogAuthorBio({ author, reviewer }) {
  if (!author) return null;

  return (
    <div className="blog-author-bio-card">
      <div className="blog-author-bio-main">
        {author.avatar && (
          <div className="blog-author-bio-avatar">
            <Image
              src={author.avatar}
              alt={author.name}
              width={76}
              height={76}
              style={{ objectFit: 'cover' }}
            />
          </div>
        )}
        <div className="blog-author-bio-info">
          <span className="blog-author-badge">Written By</span>
          <h4 className="blog-author-name">{author.name}</h4>
          <p className="blog-author-role">{author.role}</p>
          <p className="blog-author-desc">{author.bio}</p>
        </div>
      </div>

      {reviewer && (
        <div className="blog-reviewer-box">
          <div className="blog-reviewer-icon">
            <IconShield />
          </div>
          <div className="blog-reviewer-text">
            <strong>Medically Reviewed &amp; Fact-Checked</strong>
            <span>
              Reviewed by <b>{reviewer.name}</b>
              {reviewer.role ? ` (${reviewer.role})` : ''} following clinical guidelines.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
