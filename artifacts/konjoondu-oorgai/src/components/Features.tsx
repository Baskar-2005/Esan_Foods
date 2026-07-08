import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Sun, Leaf, HeartHandshake, Box, Star, Microscope } from 'lucide-react';

const features = [
  { icon: HeartHandshake, title: "Traditional Recipes", desc: "Ancient Siddha and Ayurvedic formulations passed down through generations." },
  { icon: ShieldCheck, title: "FSSAI Certified", desc: "Fully licensed and certified — 22425595000315. Safe for the whole family." },
  { icon: Check, title: "No Preservatives", desc: "Zero artificial colors, flavors, or chemicals. Pure and natural always." },
  { icon: Sun, title: "Sun Dried", desc: "Ingredients are naturally sun-dried to preserve maximum nutritional potency." },
  { icon: Leaf, title: "100% Natural", desc: "Handpicked herbs, heritage grains, and traditional millets only." },
  { icon: Microscope, title: "Quality Tested", desc: "Every batch is tested for taste, texture, and nutritional quality." },
  { icon: Box, title: "Small Batches", desc: "Crafted in small, careful quantities for consistent quality and freshness." },
  { icon: Star, title: "Loved by Families", desc: "Trusted by thousands of families across Tamil Nadu for daily wellness." }
];

export default function Features() {
  return (
    <section className="py-24 bg-muted/50 border-y border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-background shadow-sm border border-border/50 flex items-center justify-center mb-6 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <feature.icon size={28} strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
