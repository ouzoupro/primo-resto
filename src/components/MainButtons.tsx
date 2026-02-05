'use client';

import { motion } from 'framer-motion';

const LINKS = [
  {
    href: 'https://wa.me/221773639894',
    label: 'WhatsApp',
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    href: 'tel:+221773639894',
    label: 'Appeler',
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    href: 'https://www.tiktok.com/@primo.resto?_r=1&_t=ZS-93eJzkEG06q',
    label: 'TikTok',
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
      </svg>
    ),
  },
  {
    href: 'https://maps.app.goo.gl/K3eDyqkUH1HUkL9G9?g_st=aw',
    label: 'Itinéraire',
    icon: (
      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function MainButtons() {
  return (
    <motion.div
      className="w-full max-w-full md:max-w-2xl md:mx-auto rounded-2xl border border-primo-dark/15 dark:border-primo-light/20 bg-white/80 dark:bg-[#1a1410]/90 backdrop-blur-sm p-2 sm:p-3 shadow-sm"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Mobile : 4 boutons en une ligne (inchangé) | Desktop : 2x2 centrés, pas côte à côte */}
      <div className="grid grid-cols-4 md:grid-cols-2 md:gap-4 gap-2">
        {LINKS.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-w-0 flex-1 px-1 py-2.5 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl bg-primo-dark text-white text-[10px] sm:text-base font-medium shadow-primo hover:shadow-primo-lg hover:bg-primo-light transition-colors duration-300 touch-manipulation active:outline-none focus-visible:ring-2 focus-visible:ring-primo-light focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1a1410]"
            whileHover={{
              scale: 1.06,
              y: -3,
              boxShadow: '0 12px 28px rgba(184, 92, 26, 0.35)',
              transition: { duration: 0.2 },
            }}
            whileTap={{
              scale: 0.96,
              transition: { duration: 0.1 },
            }}
          >
            <span className="flex items-center justify-center shrink-0">
              {link.icon}
            </span>
            <span className="whitespace-nowrap truncate max-w-full text-center">{link.label}</span>
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
