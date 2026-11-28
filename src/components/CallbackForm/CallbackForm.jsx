'use client';

import React, { useState } from 'react';
import './CallbackForm.css';
import { IconArrowRight } from '@/components/Icons';
import { SERVICES, AREAS } from '@/data/siteData';
import { useToast } from '@/components/Toast';

export default function CallbackForm({
  title = 'Request a callback',
  defaultService = 'Nursing at home',
  defaultArea = 'Thane'
}) {
  const { showToast } = useToast();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState(defaultService);
  const [area, setArea] = useState(defaultArea);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mobile) {
      alert('Please enter your mobile number so our care team can call you.');
      return;
    }
    setSubmitted(true);
    showToast(`Thank you ${fullName || 'there'}! A care coordinator will call you regarding ${service} in ${area}.`);
    setTimeout(() => {
      setFullName('');
      setMobile('');
      setSubmitted(false);
    }, 3500);
  };

  return (
    <div className="formcard">
      <h3>{title}</h3>
      <p>A care coordinator calls you back shortly.</p>

      <form onSubmit={handleSubmit}>
        <div className="fld">
          <label>Your name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
          />
        </div>

        <div className="fld">
          <label>Mobile number *</label>
          <input
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98765 43210"
          />
        </div>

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

        <button type="submit" className="btn p">
          {submitted ? 'Request Received' : 'Request callback'}
          <IconArrowRight style={{ marginLeft: 6 }} />
        </button>

        <div className="fnote">
          By submitting you agree to be contacted. See our Privacy Policy.
        </div>
      </form>
    </div>
  );
}
