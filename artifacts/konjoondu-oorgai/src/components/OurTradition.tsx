import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Sourcing Heritage Ingredients",
    desc: "We source rare medicinal herbs, heritage grains, and ancient millets directly from trusted farmers across Tamil Nadu — always fresh, always traceable.",
    icon: "🌿"
  },
  {
    title: "Cleaning & Sun Drying",
    desc: "Every ingredient is thoroughly cleaned and sun-dried to remove all moisture. Proper drying is essential to preserve nutritional potency.",
    icon: "☀️"
  },
  {
    title: "Traditional Stone Grinding",
    desc: "Dried ingredients are stone-ground at low temperature — a method that preserves enzymes, vitamins, and the natural goodness that machines destroy.",
    icon: "🪨"
  },
  {
    title: "Precise Blending",
    desc: "Each formula is blended with exact proportions developed from generations of traditional knowledge, ensuring consistent taste and maximum benefit.",
    icon: "⚖️"
  },
  {
    title: "Quality Checking",
    desc: "Every batch is taste-tested and quality-checked before packing. We hold every product to the same standard we would hold food for our own family.",
    icon: "✅"
  },
  {
    title: "Hygienic Packing",
    desc: "Packed in food-grade, airtight packaging in a clean facility. FSSAI certified — so you can trust every spoonful.",
    icon: "📦"
  }
];

export default function OurTradition() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  return (
    <section id="story" ref={sectionRef} className="py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div 
          className="max-w-3xl mb-24"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">The Art of Tradition.</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            There are no shortcuts in our kitchen. Making a true traditional health mix is an exercise in knowledge, patience, and care. Here is how every Esan Foods product comes to life.
          </p>
        </motion.div>

        <div className="relative" ref={timelineRef}>
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border/30 rounded-full transform md:-translate-x-1/2 overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-primary origin-top"
              style={{ scaleY: pathLength, height: '100%' }}
            />
          </div>

          <div className="space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <Step 
                  key={step.title} 
                  step={step} 
                  index={index} 
                  isEven={isEven} 
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ step, index, isEven }: { step: any, index: number, isEven: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
    >
      <div className={`hidden md:block w-1/2 ${isEven ? 'pr-16 text-right' : 'pl-16 text-left'}`}>
        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
        <p className="text-muted-foreground">{step.desc}</p>
      </div>
      
      <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-background border-4 border-primary z-10 flex items-center justify-center text-xl shadow-xl shadow-primary/20">
          {step.icon}
        </div>
      </div>

      <div className="ml-16 md:hidden w-full">
        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
        <p className="text-muted-foreground text-sm">{step.desc}</p>
      </div>
      
      <div className={`hidden md:block w-1/2 ${isEven ? 'pl-16' : 'pr-16'}`} />
    </motion.div>
  );
}
