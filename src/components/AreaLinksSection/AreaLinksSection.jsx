import React from 'react';
import Link from 'next/link';
import './AreaLinksSection.css';
import { IconPin } from '@/components/Icons';
import { AREAS } from '@/data/siteData';

export default function AreaLinksSection({ bgClass = 'white' }) {
  return (
    <section className={`sec ${bgClass}`}>
      <div className="w">
        <div className="head c">
          <span className="eyebrow">Where we serve</span>
          <h2>Available across Mumbai Metropolitan Region</h2>
        </div>

        <div className="areas">
          {AREAS.map((area) => (
            <Link
              key={area}
              href={`/area/${area.toLowerCase().replace(/\s+/g, '-')}`}
              className="area"
            >
              <IconPin />
              <h3>{area}</h3>
              <p>View local coverage</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
