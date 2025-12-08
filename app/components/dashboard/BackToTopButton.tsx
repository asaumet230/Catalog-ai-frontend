'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [scrollContainer, setScrollContainer] = useState<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    setMounted(true);
    const container = document.querySelector('[data-dashboard-scroll-container]') as HTMLElement | null;
    setScrollContainer(container);

    const handleScroll = () => {
      const scrollTop = container ? container.scrollTop : window.scrollY;
      const shouldShow = scrollTop > 320;
      setVisible(shouldShow);
    };

    const targets: (HTMLElement | Window)[] = [window];
    if (container) targets.push(container);

    targets.forEach((target) => target.addEventListener('scroll', handleScroll, { passive: true }));
    handleScroll();

    return () => {
      targets.forEach((target) => target.removeEventListener('scroll', handleScroll));
    };
  }, []);

  useEffect(() => {
    if (visible) {
      requestAnimationFrame(() => setAnimateIn(true));
    } else {
      setAnimateIn(false);
    }
  }, [visible]);

  const scrollToTop = () => {
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!mounted || !visible) return null;

  return createPortal(
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`fixed bottom-5 right-4 sm:right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/90 to-blue-600/90 text-white shadow-lg shadow-cyan-900/40 backdrop-blur transition-all duration-200 ease-out hover:shadow-cyan-800/60 focus:outline-none focus:ring-2 focus:ring-cyan-200/70 focus:ring-offset-2 focus:ring-offset-slate-950 ${
        animateIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>,
    document.body
  );
}
