import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Features: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      title: 'Synchronisation SELLSY',
      description: 'Intégration en temps réel avec votre CRM pour une gestion optimale des stocks et des commandes.',
      icon: '🔄',
      color: 'from-[#E60023] to-[#FF6F00]',
    },
    {
      title: 'Catalogue Complet',
      description: 'Accédez à plus de 10 000 références produits avec des options de recherche et filtrage avancées.',
      icon: '📋',
      color: 'from-[#4CAF50] to-[#66BB6A]',
    },
    {
      title: 'Suivi des Commandes',
      description: 'Suivez vos commandes en temps réel, de la validation à la livraison, avec notifications automatiques.',
      icon: '📦',
      color: 'from-[#007BFF] to-[#40E0D0]',
    },
    {
      title: 'Paiement Sécurisé',
      description: 'Transactions B2B sécurisées avec plusieurs modes de paiement et gestion des factures en ligne.',
      icon: '💳',
      color: 'from-[#7B1FA2] to-[#9C27B0]',
    },
    {
      title: 'Interface Responsive',
      description: 'Accédez à votre espace client depuis n\'importe quel appareil, ordinateur, tablette ou smartphone.',
      icon: '📱',
      color: 'from-[#FF6F00] to-[#FFA500]',
    },
    {
      title: 'Support Dédié',
      description: 'Équipe d\'experts disponible 24/7 pour vous accompagner dans vos commandes et répondre à vos questions.',
      icon: '🎧',
      color: 'from-[#E60023] to-[#FFC0CB]',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des solutions complètes pour optimiser votre approvisionnement alimentaire
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
              }
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-lg`}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
