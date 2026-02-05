'use client';

import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  variant?: 'default' | 'billard' | 'chicha';
  children?: React.ReactNode;
  index?: number;
}

export function ServiceCard({
  title,
  description,
  image,
  imageAlt,
  variant = 'default',
  children,
  index = 0,
}: ServiceCardProps) {
  const isBurger = title.toLowerCase().includes('fast') || title.toLowerCase().includes('food');
  const isChicha = variant === 'chicha';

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
        <div
          className={`relative min-h-[200px] sm:min-h-[280px] overflow-hidden ${variant === 'default' ? 'md:order-2' : ''}`}
        >
          {image && (
            <motion.div
              className={`absolute inset-0 bg-cover bg-center ${isBurger ? 'animate-burger-hover' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
              whileHover={isBurger ? { scale: 1.05 } : {}}
              transition={{ duration: 0.4 }}
            />
          )}
          {children}
          {isChicha && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 opacity-60">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-3 h-8 rounded-full bg-white/40 animate-smoke-rise"
                  style={{ animationDelay: `${i * 1.2}s` }}
                />
              ))}
            </div>
          )}
        </div>
        <div className={`p-6 sm:p-8 flex flex-col justify-center ${variant === 'default' ? 'md:order-1' : ''}`}>
          <motion.h2
            className="font-display text-2xl sm:text-3xl text-primo-dark dark:text-primo-light mb-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {title}
          </motion.h2>
          <p className="text-text-secondary dark:text-primo-cream/90 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
