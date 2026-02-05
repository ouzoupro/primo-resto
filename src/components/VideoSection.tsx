'use client';

import { motion } from 'framer-motion';

const CHICHA_EMBED = 'https://drive.google.com/file/d/1kf57TaAUbpSG4w-0JA7cj-4ltt7r9qcN/preview';
const BILLARD_EMBED = 'https://drive.google.com/file/d/1DXk-bkOixhSuvUi1UXWtuwVcbbo8iuIr/preview';

interface VideoSectionProps {
  type: 'chicha' | 'billard';
  title: string;
  description: string;
  index?: number;
}

export function VideoSection({ type, title, description, index = 0 }: VideoSectionProps) {
  const embedUrl = type === 'chicha' ? CHICHA_EMBED : BILLARD_EMBED;

  return (
    <motion.section
      className="rounded-2xl overflow-hidden bg-white dark:bg-[#2d2018] border border-primo-dark/10 dark:border-primo-light/10 shadow-primo cursor-default"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        scale: 1.01,
        boxShadow: '0 12px 40px rgba(184, 92, 26, 0.2)',
        transition: { duration: 0.25 },
      }}
      whileTap={{ scale: 0.99, transition: { duration: 0.1 } }}
    >
      <div className="grid md:grid-cols-2 gap-0">
        <div className="relative aspect-video md:aspect-auto md:min-h-[300px] bg-black/5 dark:bg-black/20">
          <iframe
            src={embedUrl}
            title={title}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
          {type === 'chicha' && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-40 pointer-events-none">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-6 rounded-full bg-white/50 animate-smoke-rise"
                  style={{ animationDelay: `${i * 1.5}s` }}
                />
              ))}
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          <h2 className="font-display text-2xl sm:text-3xl text-primo-dark dark:text-primo-light mb-3">
            {title}
          </h2>
          <p className="text-text-secondary dark:text-primo-cream/90 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
