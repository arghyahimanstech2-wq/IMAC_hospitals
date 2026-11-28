import React from 'react';
import Link from 'next/link';
import './ServicesGrid.css';
import { IconArrowRight, IconStethoscope, IconUsers, IconBed, IconPulse } from '@/components/Icons';
import { SERVICE_DETAILS, getImageUrl } from '@/data/siteData';

export default function ServicesGrid() {
  const getIcon = (icon) => {
    switch (icon) {
      case 'steth': return <IconStethoscope />;
      case 'users': return <IconUsers />;
      case 'bed': return <IconBed />;
      case 'pulse': return <IconPulse />;
      default: return <IconStethoscope />;
    }
  };

  return (
    <section className="sec" id="services">
      <div className="w">
        <div className="head c">
          <span className="eyebrow">Our services</span>
          <h2>Four ways we care for your family at home</h2>
          <p>From a single nursing visit to a full home ICU, one team coordinates everything.</p>
        </div>

        <div className="grid g4">
          {SERVICE_DETAILS.map((service) => (
            <Link
              key={service.id}
              href={service.route}
              className="card"
            >
              <div className="ph r32">
                <img
                  src={getImageUrl(service.cardImageKey, 700)}
                  alt={service.title}
                  loading="lazy"
                />
              </div>

              <div className="body">
                <div className="ib">
                  {getIcon(service.icon)}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="link">
                  Explore {service.shortTitle}
                  <IconArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
