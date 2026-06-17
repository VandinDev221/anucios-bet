import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HERO_IMG = "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1920";

export default function HeroSection() {
  const [showImage, setShowImage] = useState(true);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(250,204,21,0.18),_transparent_32%),linear-gradient(135deg,_#050505,_#111827_45%,_#020617)]" />
        {showImage && (
          <img
            src={HERO_IMG}
            alt=""
            aria-hidden="true"
            onError={() => setShowImage(false)}
            className="h-full w-full object-cover opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
      </div>

      {/* Vector Streak Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-primary/10 rotate-[15deg] origin-top" />
        <div className="absolute top-0 right-1/3 w-px h-full bg-primary/10 -rotate-[20deg] origin-top" />
        <div className="absolute bottom-0 left-1/2 w-[200%] h-px bg-primary/10 rotate-[45deg]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block font-mono text-sm tracking-[0.3em] text-primary uppercase mb-4">
            Vitrine de Anúncios
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-heading font-black text-4xl md:text-6xl lg:text-8xl uppercase leading-[0.9] tracking-tight max-w-5xl"
        >
          Conteúdo Esportivo Com{' '}
          <span className="text-primary">Espaços de Anúncio</span>{' '}
          em Destaque
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mt-8 leading-relaxed"
        >
          Página leve com 15 destaques editoriais e formatos prontos para banners,
          popup, sticky e inserções entre blocos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => document.getElementById('player-1')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Começar</span>
            <ChevronDown className="w-5 h-5 text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}