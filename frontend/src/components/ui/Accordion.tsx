import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FAQ } from '@/types';

interface AccordionItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ faq, isOpen, onToggle }) => (
  <div className="border-b border-gray-100 last:border-0">
    <button
      type="button"
      className={cn(
        'flex w-full items-start justify-between gap-4 py-5 text-left',
        'text-body-md font-semibold text-gray-900 transition-colors duration-200',
        'hover:text-brand-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red-500/30 focus-visible:ring-offset-1 focus-visible:rounded'
      )}
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`accordion-${faq.id}`}
    >
      <span>{faq.question}</span>
      <motion.span
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.2 }}
        className="mt-0.5 flex-shrink-0 text-brand-red-500"
        aria-hidden="true"
      >
        <ChevronDown className="h-5 w-5" />
      </motion.span>
    </button>

    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id={`accordion-${faq.id}`}
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="overflow-hidden"
          role="region"
          aria-labelledby={`accordion-button-${faq.id}`}
        >
          <p className="pb-5 text-body-md leading-relaxed text-gray-600">{faq.answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

interface AccordionProps {
  items: FAQ[];
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  className,
}) => {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={cn('divide-y divide-gray-100 rounded-2xl bg-white p-2 shadow-card', className)}>
      {items.map((faq) => (
        <AccordionItem
          key={faq.id}
          faq={faq}
          isOpen={openIds.has(faq.id)}
          onToggle={() => toggle(faq.id)}
        />
      ))}
    </div>
  );
};