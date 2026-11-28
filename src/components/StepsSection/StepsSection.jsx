import React from 'react';
import './StepsSection.css';
import { HOW_IT_WORKS_STEPS } from '@/data/siteData';

export default function StepsSection({
  title = 'Care starts in four simple steps',
  eyebrow = 'How it works',
  customSteps
}) {
  const stepsToRender = customSteps || HOW_IT_WORKS_STEPS;

  return (
    <section className="sec white">
      <div className="w">
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>

        <div className="steps">
          {stepsToRender.map((step, i) => (
            <div key={i} className="step">
              <div className="n">{step.step || i + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
