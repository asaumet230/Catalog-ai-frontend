'use client';

import { useState, useEffect } from 'react';
import {
  Zap,
  Layers,
  CheckSquare,
  FileSpreadsheet,
  Sparkles,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

interface NavSection {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const sections: NavSection[] = [
  { id: 'quick-start', label: 'Quick Start', icon: Zap },
  { id: 'platforms', label: 'Platform Specs', icon: Layers },
  { id: 'validation', label: 'Validation Rules', icon: CheckSquare },
  { id: 'excel-guide', label: 'Excel Guide', icon: FileSpreadsheet },
  { id: 'ai-content', label: 'AI Content', icon: Sparkles },
  { id: 'troubleshooting', label: 'Troubleshooting', icon: HelpCircle },
  { id: 'best-practices', label: 'Best Practices', icon: Lightbulb },
];

export function DocsSidebar() {
  const [activeSection, setActiveSection] = useState('quick-start');

  useEffect(() => {
    const scrollContainer = document.querySelector('[data-dashboard-scroll-container]') as HTMLElement | null;
    const getScrollPosition = () => (scrollContainer ? scrollContainer.scrollTop : window.scrollY);
    const getElementTop = (element: HTMLElement) => {
      const containerTop = scrollContainer?.getBoundingClientRect().top ?? 0;
      return getScrollPosition() + (element.getBoundingClientRect().top - containerTop);
    };

    const handleScroll = () => {
      const scrollPosition = getScrollPosition() + 120;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const elementTop = getElementTop(element);
          const elementBottom = elementTop + element.offsetHeight;
          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    const target: HTMLElement | Window = scrollContainer ?? window;
    target.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => target.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    const scrollContainer = document.querySelector('[data-dashboard-scroll-container]') as HTMLElement | null;
    if (element) {
      const containerTop = scrollContainer?.getBoundingClientRect().top ?? 0;
      const currentScroll = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
      const targetPosition = currentScroll + (element.getBoundingClientRect().top - containerTop) - 100;

      if (scrollContainer) {
        scrollContainer.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      } else {
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <aside className="lg:sticky lg:top-8 h-fit">
      <div className="card-base p-6">
        <h3 className="text-lg font-bold text-white mb-4">
          On This Page
        </h3>
        <nav className="space-y-1">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;

            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg
                  text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-left">{section.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
