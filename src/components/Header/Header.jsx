'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Header.css';
import { usePathname } from 'next/navigation';
import {
  IconPin,
  IconClock,
  IconPhone,
  IconChevronDown,
  IconMenu,
  IconX,
  IconStethoscope,
  IconUsers,
  IconBed,
  IconPulse
} from '@/components/Icons';
import { CONTACT_INFO, SERVICE_DETAILS } from '@/data/siteData';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Lock background body scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close menu and collapse Services on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const getServiceIcon = (id) => {
    switch (id) {
      case 'nursing': return <IconStethoscope />;
      case 'attendant': return <IconUsers />;
      case 'equipment': return <IconBed />;
      case 'icu': return <IconPulse />;
      default: return <IconStethoscope />;
    }
  };

  const isNavActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  const isServicesActive = SERVICE_DETAILS.some(
    (s) => pathname === s.route || pathname.startsWith(s.route + '/')
  );

  return (
    <>
      {/* Top Notification Bar */}
      <div className="top">
        <div className="w">
          <span>
            <IconPin />
            Thane · Andheri · Mumbai · Navi Mumbai · Panvel
          </span>
          <span>
            <IconClock />
            {CONTACT_INFO.hours}
          </span>
        </div>
      </div>

      {/* Sticky Main Navigation */}
      <header className={`nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="w">
          <Link href="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
            <Image
              src="/images/logo.png"
              alt="IMAC At Home"
              width={160}
              height={54}
              priority
              style={{ height: 54, width: 'auto' }}
            />
          </Link>

          {/* Desktop & Mobile Menu */}
          <nav className="m">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={pathname === '/' ? 'on' : ''}
            >
              Home
            </Link>

            <div className={`dd ${servicesOpen ? 'open' : ''}`}>
              <button
                type="button"
                className={`dd-trigger ${isServicesActive ? 'on' : ''}`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
              >
                <span>Services</span>
                <IconChevronDown className={`dd-icon ${servicesOpen ? 'rotate' : ''}`} />
              </button>
              <div className="menu">
                <div className="box">
                  {SERVICE_DETAILS.map((service) => (
                    <Link
                      key={service.id}
                      href={service.route}
                      className={pathname === service.route ? 'on' : ''}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setServicesOpen(false);
                      }}
                    >
                      <span className="ib">
                        {getServiceIcon(service.id)}
                      </span>
                      <span>
                        {service.title}
                        <small>{service.subtitle}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/area"
              onClick={() => setMobileMenuOpen(false)}
              className={isNavActive('/area') ? 'on' : ''}
            >
              Areas
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={isNavActive('/about') ? 'on' : ''}
            >
              About
            </Link>

            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={isNavActive('/blog') ? 'on' : ''}
            >
              Blog
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={isNavActive('/contact') ? 'on' : ''}
            >
              Contact
            </Link>

            {/* Mobile Only Assessment CTA Button */}
            <div className="m-cta-wrap">
              <Link
                href="/contact"
                className="btn p full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <IconPhone />
                Book free assessment
              </Link>
            </div>
          </nav>

          <Link href="/contact" className="btn p sm nav-cta">
            <IconPhone />
            Book free assessment
          </Link>

          <button
            type="button"
            className="burger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </header>
    </>
  );
}
