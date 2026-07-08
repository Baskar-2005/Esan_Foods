import React from 'react';
import { motion } from 'framer-motion';

const usageGuides = [
  {
    emoji: '🥛',
    meal: 'Warm Milk',
    product: "Men's / Women's Health Mix",
    desc: 'Mix 2 tablespoons of the health mix into 120 ml warm milk. Stir well and drink daily for best results. Add country sugar (nattu sakkarai) for natural sweetness.',
    color: 'from-pink-900/80 via-pink-900/30 to-transparent',
    bg: 'bg-gradient-to-br from-pink-50 to-green-50',
  },
  {
    emoji: '🌿',
    meal: 'Rice or Idly',
    product: 'Mudakkathan Keerai Powder',
    desc: 'Mix the Balloon Vine leaf powder directly into rice with a drizzle of sesame oil, or serve alongside idly/dosa as a nutritious and medicinal side dish.',
    color: 'from-green-900/80 via-green-900/30 to-transparent',
    bg: 'bg-gradient-to-br from-green-50 to-emerald-50',
  },
  {
    emoji: '💪',
    meal: 'Post-Workout',
    product: 'Protein Powder',
    desc: 'Mix 2 tablespoons of our natural protein powder in 200 ml water or milk. Take 30 minutes after exercise for effective muscle recovery and growth.',
    color: 'from-orange-900/80 via-orange-900/30 to-transparent',
    bg: 'bg-gradient-to-br from-orange-50 to-amber-50',
  },
  {
    emoji: '🍛',
    meal: 'Rice or Dosa',
    product: 'Pirandai Idly Podi',
    desc: 'Sprinkle the Pirandai podi generously on hot idly or dosa. Mix with a teaspoon of sesame oil for enhanced absorption of its bone-strengthening compounds.',
    color: 'from-teal-900/80 via-teal-900/30 to-transparent',
    bg: 'bg-gradient-to-br from-teal-50 to-green-50',
  },
];

export default function RecipePairing() {
  return (
    <section id="recipes" className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 border"
              style={{ background: 'rgba(34,105,58,0.08)', color: 'hsl(142,55%,32%)', borderColor: 'rgba(34,105,58,0.2)' }}>
              🌿 How to Use
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Best Ways to Use</h2>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Simple, effective ways to include Esan Foods products in your daily wellness routine.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {usageGuides.map((guide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className={`relative h-[200px] sm:h-[240px] rounded-3xl overflow-hidden mb-4 sm:mb-6 ${guide.bg} flex items-center justify-center`}>
                <span className="text-[100px] sm:text-[130px] opacity-20 select-none">{guide.emoji}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5 sm:p-8 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-primary px-3 py-1 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                      {guide.product}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-1">
                    {guide.emoji} With {guide.meal}
                  </h3>
                </div>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base px-1 sm:px-2 leading-relaxed">{guide.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
