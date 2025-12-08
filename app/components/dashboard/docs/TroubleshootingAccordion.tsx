'use client';

import { useState, useMemo } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import type { FAQItem } from '@/app/interfaces';

interface TroubleshootingAccordionProps {
  items: FAQItem[];
}

const categoryLabels = {
  general: 'General',
  validation: 'Validation',
  processing: 'Processing',
  export: 'Export & Import'
};

export function TroubleshootingAccordion({ items }: TroubleshootingAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FAQItem['category']>('all');

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch =
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.answer.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [items, search, categoryFilter]);

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const itemsByCategory = useMemo(() => {
    const grouped: Record<string, FAQItem[]> = {
      general: [],
      validation: [],
      processing: [],
      export: []
    };

    filteredItems.forEach(item => {
      grouped[item.category].push(item);
    });

    return grouped;
  }, [filteredItems]);

  return (
    <div className="space-y-6">
      {/* Search & Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as typeof categoryFilter)}
          className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
        >
          <option value="all">All Categories</option>
          <option value="general">General</option>
          <option value="validation">Validation</option>
          <option value="processing">Processing</option>
          <option value="export">Export & Import</option>
        </select>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-400">
        {filteredItems.length} question{filteredItems.length !== 1 ? 's' : ''} found
      </div>

      {/* Accordion by Category */}
      {Object.entries(itemsByCategory).map(([category, categoryItems]) => {
        if (categoryItems.length === 0) return null;

        return (
          <div key={category}>
            <h3 className="text-lg font-bold text-white mb-4">
              {categoryLabels[category as keyof typeof categoryLabels]}
            </h3>
            <div className="space-y-2">
              {categoryItems.map((item) => {
                const isOpen = openItems.has(item.id);

                return (
                  <div
                    key={item.id}
                    className="rounded-xl bg-white/5 border border-white/10 overflow-hidden transition-all duration-200 hover:bg-white/[0.07]"
                  >
                    {/* Question */}
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full flex items-center justify-between gap-4 p-4 text-left"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <HelpCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span className="font-semibold text-white">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Answer */}
                    {isOpen && (
                      <div className="px-4 pb-4 pt-0">
                        <div className="pl-8 text-slate-300 leading-relaxed">
                          {item.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No questions match your search</p>
        </div>
      )}
    </div>
  );
}
