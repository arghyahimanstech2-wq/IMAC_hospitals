import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions | IMAC At Home',
  description: 'Terms and conditions governing home healthcare, nursing, patient attendant, and equipment rental services provided by IMAC At Home.',
  alternates: {
    canonical: 'https://imacathome.com/terms',
  },
};

export default function TermsPage() {
  const sections = [
    {
      title: '1. Definitions & scope',
      content: 'Definitions of services, customer, caregiver and equipment.'
    },
    {
      title: '2. Nature of services',
      content: 'Services are non-emergency, follow the treating doctor’s advice and are not a hospital.'
    },
    {
      title: '3. Booking, fees & payment',
      content: 'Packages, prepayment and taxes.'
    },
    {
      title: '4. Cancellation & refund',
      content: 'Time windows and partial refunds.'
    },
    {
      title: '5. Caregiver replacement',
      content: 'Conditions and timelines for replacement.'
    },
    {
      title: '6. Customer responsibilities',
      content: 'Safe environment, accurate medical information and conduct.'
    },
    {
      title: '7. Equipment rental',
      content: 'Deposit, damage or loss, prescription and pickup.'
    },
    {
      title: '8. Liability & limitations',
      content: 'To be drafted with legal counsel.'
    },
    {
      title: '9. Grievance & contact',
      content: 'How to raise a concern.'
    },
    {
      title: '10. Governing law',
      content: 'To be confirmed by legal counsel.'
    }
  ];

  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="doc">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Terms &amp; Conditions</b>
          </div>
          <h1>Terms &amp; Conditions</h1>
          <p style={{ marginTop: 8 }}>Last updated: November 2026</p>

          {sections.map((sec, idx) => (
            <div key={idx}>
              <h2>{sec.title}</h2>
              <p>{sec.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
