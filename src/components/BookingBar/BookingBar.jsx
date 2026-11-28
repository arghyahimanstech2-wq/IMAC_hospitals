'use client';

import React, { useState } from 'react';
import './BookingBar.css';
import { IconArrowRight } from '@/components/Icons';
import { SERVICES, AREAS } from '@/data/siteData';
import { useToast } from '@/components/Toast';

export default function BookingBar() {
  const { showToast } = useToast();
  const [service, setService] = useState(SERVICES[0]);
  const [area, setArea] = useState(AREAS[0]);
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone) {
      alert('Please provide your mobile number so our coordinator can contact you.');
      return;
    }
    showToast(`Request received! We will call you regarding ${service} in ${area}.`);
    setPhone('');
  };

  return (
    <div className="book">
      <form onSubmit={handleSubmit} className="bookbar">
        <div className="fld">
          <label>Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="fld">
          <label>Area</label>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
          >
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        <div className="fld">
          <label>Mobile number</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91"
          />
        </div>

        <button type="submit" className="btn s">
          Request callback
          <IconArrowRight />
        </button>
      </form>
    </div>
  );
}
