import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | IMAC At Home',
  description: 'Privacy policy for IMAC At Home detailing how patient medical information, contact details, and personal data are collected, processed, and safeguarded.',
  alternates: {
    canonical: 'https://imacathome.com/privacy',
  },
};

export default function PrivacyPage() {
  const sections = [
    {
      title: '1. Who we are',
      content: 'Data fiduciary details and grievance contact.'
    },
    {
      title: '2. Data we collect',
      content: 'Name, phone, address, patient health details, call recordings and website analytics.'
    },
    {
      title: '3. Why we collect it',
      content: 'Assessment, caregiver matching, service delivery, support and measurement.'
    },
    {
      title: '4. Consent & notice',
      content: 'Plain-language consent at submission, and the right to withdraw.'
    },
    {
      title: '5. Sharing',
      content: 'Caregivers, delivery partners and payment processors; no sale of data.'
    },
    {
      title: '6. Cookies & analytics',
      content: 'Analytics and advertising measurement with a consent banner.'
    },
    {
      title: '7. Retention & security',
      content: 'How long data is kept and how it is protected.'
    },
    {
      title: '8. Your rights',
      content: 'Access, correction, erasure and grievance redressal under applicable Indian law.'
    },
    {
      title: '9. Children’s data',
      content: 'Handling of data relating to minors.'
    },
    {
      title: '10. Contact',
      content: 'Grievance officer details.'
    }
  ];

  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="w">
        <div className="doc">
          <div className="crumb">
            <Link href="/">Home</Link> &nbsp;/&nbsp; <b>Privacy Policy</b>
          </div>
          <h1>Privacy Policy</h1>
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
