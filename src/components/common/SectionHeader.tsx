import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from './Badge';

interface SectionHeaderProps {
  badgeText: string;
  title: string;
  highlightedWord?: string;
  subtitle: string;
  align?: 'left' | 'center';
  badgeVariant?: 'cyan' | 'indigo' | 'purple' | 'emerald' | 'amber' | 'slate';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badgeText,
  title,
  highlightedWord,
  subtitle,
  align = 'center',
  badgeVariant = 'cyan',
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 md:mb-16 ${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}
    >
      <div className={`flex items-center mb-3.5 ${isCentered ? 'justify-center' : 'justify-start'}`}>
        <Badge variant={badgeVariant} dot>
          {badgeText}
        </Badge>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
        {title}{' '}
        {highlightedWord && (
          <span className="text-gradient-primary relative inline-block">
            {highlightedWord}
            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 rounded-full opacity-80" />
          </span>
        )}
      </h2>

      <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
};
