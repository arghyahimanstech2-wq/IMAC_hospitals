import React from 'react';
import './PhotoMosaic.css';
import { getImageUrl } from '@/data/siteData';

export default function PhotoMosaic({
  imageKeys = [],
  eyebrow,
  title,
  bgClass = ''
}) {
  return (
    <section className={`sec ${bgClass}`}>
      <div className="w">
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>

        <div className="mos">
          {imageKeys.slice(0, 6).map((key, i) => {
            const spanClass = ['a', 'b', '', '', 'b', ''][i % 6];
            return (
              <div key={`${key}-${i}`} className={`ph ${spanClass}`}>
                <img
                  src={getImageUrl(key, 800)}
                  alt={`IMAC Home healthcare moment ${i + 1}`}
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
