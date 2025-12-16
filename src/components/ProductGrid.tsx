import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  badge?: string;
}

const ProductGrid: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const products: Product[] = [
    {
      id: 1,
      name: 'Fruits et Légumes Frais',
      category: 'Produits Frais',
      price: 'À partir de 15€',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop',
      badge: 'Nouveau',
    },
    {
      id: 2,
      name: 'Viandes et Volailles',
      category: 'Boucherie',
      price: 'À partir de 25€',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&h=600&fit=crop',
    },
    {
      id: 3,
      name: 'Produits Laitiers',
      category: 'Frais',
      price: 'À partir de 8€',
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&h=600&fit=crop',
      badge: 'Populaire',
    },
    {
      id: 4,
      name: 'Épicerie Fine',
      category: 'Épicerie',
      price: 'À partir de 12€',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop',
    },
    {
      id: 5,
      name: 'Boissons et Jus',
      category: 'Boissons',
      price: 'À partir de 6€',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=600&fit=crop',
    },
    {
      id: 6,
      name: 'Produits Surgelés',
      category: 'Surgelés',
      price: 'À partir de 10€',
      image: 'https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=800&h=600&fit=crop',
    },
  ];

  return (
    <section id="catalogue" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Notre Catalogue
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de produits alimentaires de qualité
          </p>
        </motion.div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {product.badge && (
                <div className="absolute top-4 right-4 z-10 bg-[#E60023] text-white px-3 py-1 rounded-full text-sm font-bold">
                  {product.badge}
                </div>
              )}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <div className="text-sm text-[#E60023] font-semibold mb-2">
                  {product.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#E60023]">
                    {product.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-[#E60023] text-white rounded-full font-medium hover:bg-[#C5001E] transition-colors"
                  >
                    Voir plus
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            Voir Tout le Catalogue
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
