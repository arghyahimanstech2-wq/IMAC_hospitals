'use client';

import React, { useState } from 'react';
import './BookingBar.css';
import { IconArrowRight } from '@/components/Icons';
import { SERVICES, AREAS } from '@/data/siteData';
import { useToast } from '@/components/Toast';
import { submitPublicLead } from '@/lib/api';

export default function BookingBar() {
  const { showToast } = useToast();
  const [service, setService] = useState(SERVICES[0]);
  const [area, setArea] = useState(AREAS[0]);
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      alert('Please provide your mobile number so our coordinator can contact you.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitPublicLead({
        name: 'Quick Callback Enquiry',
        phone: phone.trim(),
        service,
        area,
        source: 'Website form',
        message: `Quick callback bar request for ${service} in ${area}`,
      });
      const ref = res?.response?.ref;
      showToast(
        ref
          ? `Request ${ref} received! We will call you regarding ${service} in ${area}.`
          : `Request received! We will call you regarding ${service} in ${area}.`
      );
      setPhone('');
    } catch (err) {
      showToast(err.message || 'Could not submit request. Please call +91 74997 86044.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="book">
      <form onSubmit={handleSubmit} className="bookbar">
        <div className="fld">
          <label>Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            disabled={submitting}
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
            disabled={submitting}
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
            disabled={submitting}
          />
        </div>

        <button type="submit" className="btn s" disabled={submitting}>
          {submitting ? 'Sending…' : 'Request callback'}
          <IconArrowRight />
        </button>
      </form>
    </div>
  );
}
