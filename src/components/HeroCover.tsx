'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

/* Photo de couverture fournie par le client */
const COVER_IMAGE = '/cover.png';

export function HeroCover() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section className="relative w-full min-h-[55vh] sm:min-h-[70vh] md:min-h-[85vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Image de couverture */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${COVER_IMAGE})` }}
        />
        {/* Réduction luminosité pour faire ressortir le logo */}
        <div
          className="absolute inset-0 bg-black/25"
          aria-hidden
        />
        {/* Dégradé général */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/65"
          aria-hidden
        />
        {/* Dégradé en bas pour fusion avec le fond du site */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, var(--bg-primary) 0%, var(--bg-primary) 25%, transparent 100%)',
          }}
          aria-hidden
        />
      </div>

      {/* Logo + bouton thème en haut de la photo - logo agrandi sur mobile */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-4 sm:py-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          {!logoError ? (
            <Image
              src="/logo.png"
              alt="Primo Resto Thiès"
              width={180}
              height={64}
              className="h-12 w-auto sm:h-14 md:h-12 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
              priority
              unoptimized
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="font-display text-xl sm:text-2xl font-bold text-white drop-shadow-md">
              Primo Resto
            </span>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ThemeToggle onDarkBackground />
        </motion.div>
      </div>

      {/* Texte centré : une seule ligne sur mobile, animation couleurs conservée */}
      <div className="relative z-10 px-3 py-16 text-center flex flex-col items-center justify-center flex-1">
        <motion.h1
          className="text-[clamp(0.95rem,4.8vw,1.6rem)] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-center max-w-4xl mb-3 sm:mb-4 whitespace-nowrap"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="bg-gradient-to-r from-white via-primo-cream to-primo-light bg-clip-text text-transparent animate-gradient-text inline-block max-w-full"
            style={{
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% auto',
            }}
          >
            Bienvenue au Primo Resto
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/90 text-sm sm:text-base md:text-lg font-medium drop-shadow-md animate-soft-glow"
        >
          Restaurant · Lounge · Billard · Fast-Food · Dibiterie
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-2 text-white/75 text-xs sm:text-sm"
        >
          Thiès, Sénégal
        </motion.p>
      </div>
    </section>
  );
}
