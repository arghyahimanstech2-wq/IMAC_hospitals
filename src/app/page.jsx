import React from 'react';
import Hero from '@/components/Hero';
import BookingBar from '@/components/BookingBar';
import ServicesGrid from '@/components/ServicesGrid';
import WhyChooseUs from '@/components/WhyChooseUs';
import PhotoMosaic from '@/components/PhotoMosaic';
import StepsSection from '@/components/StepsSection';
import CarouselSection from '@/components/CarouselSection';
import PlansSection from '@/components/PlansSection';
import AreaLinksSection from '@/components/AreaLinksSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import { FAQS, getImageUrl } from '@/data/siteData';
import { fetchPublicSiteData } from '@/lib/api';

export const revalidate = 60;

export const metadata = {
  title: 'IMAC At Home — Nurses & Attendants at Home in Mumbai, Thane & Navi Mumbai',
  description: 'Book qualified nurses, patient attendants, home ICU setup & hospital beds on rent at home across Mumbai Metropolitan Region. 24×7 care coordination.',
  alternates: {
    canonical: 'https://imacathome.com',
  },
};

export default async function HomePage() {
  const siteData = await fetchPublicSiteData();
  const homePlans = siteData?.settings?.homePlans?.length ? siteData.settings.homePlans : undefined;
  const homeFaqs = siteData?.settings?.faqs?.home?.length ? siteData.settings.faqs.home : FAQS.home;

  return (
    <>
      <JsonLd
        type="FAQPage"
        faqItems={homeFaqs}
      />

      <Hero />
      <BookingBar />
      <ServicesGrid />
      <WhyChooseUs />

      <PhotoMosaic
        imageKeys={['cg3', 'phy1', 'ox0', 'mn1', 'cg1', 'doc1']}
        eyebrow="Compassionate care, at home"
        title="Every need, under one roof"
        bgClass="mist"
      />

      <StepsSection />
      <CarouselSection />
      <PlansSection plans={homePlans} />

      {/* Area Banner & Grid */}
      <section className="sec">
        <div className="w">
          <div className="ph r217 banner">
            <img
              src={getImageUrl('mum0', 1200)}
              alt="Mumbai skyline overview - IMAC coverage area"
              loading="lazy"
            />
          </div>
        </div>
        <AreaLinksSection bgClass="" />
      </section>

      <FaqSection items={homeFaqs} />
      <CtaSection />
    </>
  );
}
