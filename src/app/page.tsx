'use client';

import { Header } from '@/components/Header';
import { HeroCover } from '@/components/HeroCover';
import { MainButtons } from '@/components/MainButtons';
import { ServiceCard } from '@/components/ServiceCard';
import { VideoSection } from '@/components/VideoSection';
import { AddressBlock } from '@/components/AddressBlock';
import { motion } from 'framer-motion';

const SERVICES = [
  {
    title: 'Fast food',
    description:
      'Burgers, frites, sandwichs et formules rapides pour une pause délice à toute heure. Des produits frais et une cuisine généreuse.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    imageAlt: 'Fast food burgers',
    index: 0,
  },
  {
    title: 'Restaurant',
    description:
      'Une cuisine généreuse et conviviale : plats du jour, grillades et formules pour déjeuner ou dîner en toute sérénité.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    imageAlt: 'Restaurant et plats',
    index: 1,
  },
  {
    title: 'Dibiterie',
    description:
      'Grillades de viande et de poulet, brochettes, méchouis et bien plus. Une cuisson au feu de bois pour des saveurs authentiques et généreuses.',
    image: '/dibiterie.png',
    imageAlt: 'Grillades et brochettes à la dibiterie',
    index: 2,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <HeroCover />
      <Header />

      <main className="flex-1">
        {/* Intro courte */}
        <motion.section
          className="relative py-8 sm:py-10 px-4 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-2xl mx-auto text-center relative">
            <motion.p
              className="text-text-secondary dark:text-primo-cream/80 text-base sm:text-lg"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Un lieu unique à Thiès pour manger, jouer au billard, savourer une chicha et passer de bons moments entre amis.
            </motion.p>
          </div>
        </motion.section>

        {/* Services */}
        <section className="max-w-6xl mx-auto px-4 py-12 sm:py-16 space-y-12 sm:space-y-16">
          <motion.h2
            className="font-display text-2xl sm:text-3xl text-center text-primo-dark dark:text-primo-light"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Nos services
          </motion.h2>

          {SERVICES.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              imageAlt={service.imageAlt}
              index={service.index}
            />
          ))}

          <VideoSection
            type="billard"
            title="Salle billard"
            description="Un cadre convivial et chaleureux pour partager des pizzas, jouer au billard et profiter de bons moments entre amis."
            index={3}
          />

          <VideoSection
            type="chicha"
            title="Salle Chicha / coin détente"
            description="Un espace calme et privé pour savourer votre shisha, oublier le stress et passer un moment agréable entre amis."
            index={4}
          />

          <AddressBlock />
        </section>

        {/* CTA footer */}
        <motion.section
          className="border-t border-primo-dark/10 dark:border-primo-light/10 bg-primo-cream/30 dark:bg-primo-dark/10 py-10 px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-text-secondary dark:text-primo-cream/80 mb-6">
              Envie de nous rejoindre ? Passez nous voir ou contactez-nous.
            </p>
            <MainButtons />
          </div>
        </motion.section>
      </main>

      <footer className="py-6 px-4 text-center text-sm text-text-secondary dark:text-primo-cream/70 border-t border-primo-dark/10 dark:border-primo-light/10">
        <p>© {new Date().getFullYear()} Primo Resto Thiès. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
