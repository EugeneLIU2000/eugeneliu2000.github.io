'use client';

/* eslint-disable nextjs/no-html-link-for-pages -- Native navigation works on the static host without a client router. */
import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

export function SiteHeader({ personal = false }: { personal?: boolean }) {
  const [surface, setSurface] = useState<'top' | 'scrolled'>('top');
  const [activeHash, setActiveHash] = useState<string>('');

  useEffect(() => {
    const updateOnScroll = () => {
      setSurface(window.scrollY > 16 ? 'scrolled' : 'top');
      if (personal) return;

      const sectionIds = ['about', 'research', 'updates', 'journey'];
      let current = '#about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [personal]);

  const isCurrentSection = (hash: string) => {
    if (personal) return undefined;
    if (hash === '#about' && activeHash === '#about') return 'location';
    if (hash === '#research' && activeHash === '#research') return 'location';
    if (
      hash === '#journey' &&
      (activeHash === '#journey' || activeHash === '#updates')
    )
      return 'location';
    return undefined;
  };

  return (
    <header className="site-header-shell" data-surface={surface}>
      <div className="site-header">
        <a className="site-brand" href={personal ? '/' : '#about'}>
          Yingjian Liu
        </a>
        <nav aria-label="Main navigation">
          <a
            href={personal ? '/' : '#about'}
            aria-current={isCurrentSection('#about')}
          >
            {personal ? 'Home' : 'About'}
          </a>
          <a
            href={personal ? '/#research' : '#research'}
            aria-current={isCurrentSection('#research')}
          >
            Publications
          </a>
          <a
            href={personal ? '/#journey' : '#journey'}
            aria-current={isCurrentSection('#journey')}
          >
            CV
          </a>
          <a href="/moments/" aria-current={personal ? 'page' : undefined}>
            Moments
          </a>
        </nav>
        <a
          className="header-contact"
          href="mailto:yingjian@lorentz.leidenuniv.nl"
        >
          Email <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer-band">
      <div className="site-footer">
        <div className="footer-identity">
          <a className="footer-name" href="/#about">
            Yingjian Liu
          </a>
          <p>Theoretical physics · Leiden University</p>
        </div>
        <div className="footer-links">
          <a
            className="footer-link"
            href="mailto:yingjian@lorentz.leidenuniv.nl"
          >
            <Mail size={15} aria-hidden="true" /> Email{' '}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            className="footer-link"
            href="https://scholar.google.com/citations?user=kPzCqSAAAAAJ&hl=en"
          >
            Google Scholar <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="footer-link" href="/moments/">
            Moments
          </a>
        </div>
        <div className="copyright">
          <p>© 2026 Yingjian Liu</p>
          <p>Last updated September 2026</p>
        </div>
      </div>
    </footer>
  );
}
