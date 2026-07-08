import React from 'react';
import { motion } from 'framer-motion';

import mensHealthImg from '@assets/image_1783527669137.png';
import boneStrongImg from '@assets/image_1783527696440.png';
import sugarControlImg from '@assets/image_1783527708060.png';
import womensHealthImg from '@assets/image_1783527721461.png';
import proteinPowderImg from '@assets/image_1783527733719.png';
import mudakkathanImg from '@assets/image_1783527743703.png';
import vallaraiImg from '@assets/image_1783527764156.png';
import moringhamImg from '@assets/image_1783527777406.png';
import pirandaiThuvaiyalImg from '@assets/image_1783527810832.png';
import pirandaiIdlyPodiImg from '@assets/image_1783527823205.png';

const images = [
  { src: mensHealthImg,       label: "Men's Health Mix",          className: "col-span-1 row-span-2" },
  { src: boneStrongImg,       label: 'Bone Strong Health Mix',    className: "col-span-1 row-span-1" },
  { src: sugarControlImg,     label: 'Sugar Control Health Mix',  className: "col-span-1 row-span-1" },
  { src: womensHealthImg,     label: "Women's Health Mix",        className: "col-span-1 row-span-1" },
  { src: proteinPowderImg,    label: 'Protein Powder',            className: "col-span-1 row-span-1" },
  { src: mudakkathanImg,      label: 'Mudakkathan Keerai Powder', className: "col-span-1 row-span-2" },
  { src: vallaraiImg,         label: 'Vallarai Keerai Powder',    className: "col-span-1 row-span-1" },
  { src: moringhamImg,        label: 'Moringa Leaf Powder',       className: "col-span-1 row-span-1" },
  { src: pirandaiThuvaiyalImg,label: 'Pirandai Thuvaiyal Podi',   className: "col-span-1 row-span-1" },
  { src: pirandaiIdlyPodiImg, label: 'Pirandai Idly Podi',        className: "col-span-2 row-span-1" },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Every Product, Crafted with Care</h2>
          <p className="text-muted-foreground text-lg">Our health range — traditional recipes from our kitchen to your home.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`${img.className} rounded-2xl overflow-hidden group relative`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-bold">{img.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
