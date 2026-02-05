'use client';

import { motion } from 'framer-motion';

const MAPS_LINK = 'https://maps.app.goo.gl/K3eDyqkUH1HUkL9G9?g_st=aw';
const ADDRESS =
  'En face de l\'école CEPEX, à côté de la station Shell, presque en face du Lycée Malick Sy, Thiès, Sénégal';

export function AddressBlock() {
  return (
    <motion.section
      className="rounded-2xl overflow-hidden bg-gradient-to-br from-primo-dark/10 to-primo-light/10 dark:from-primo-dark/20 dark:to-primo-light/20 border border-primo-dark/20 dark:border-primo-light/20 p-6 sm:p-8 cursor-default"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{
        scale: 1.01,
        boxShadow: '0 12px 40px rgba(184, 92, 26, 0.15)',
        transition: { duration: 0.25 },
      }}
      whileTap={{ scale: 0.99, transition: { duration: 0.1 } }}
    >
      <h2 className="font-display text-xl sm:text-2xl text-primo-dark dark:text-primo-light mb-4">
        Nous trouver
      </h2>
      <p className="text-text-secondary dark:text-primo-cream/90 mb-4 leading-relaxed">
        <strong className="text-primo-dark dark:text-primo-light">Primo Resto</strong> – {ADDRESS}
      </p>
      <motion.a
        href={MAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primo-dark text-white font-medium shadow-primo hover:shadow-primo-lg hover:bg-primo-light transition-all w-fit"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Suivre l&apos;itinéraire
      </motion.a>
    </motion.section>
  );
}
