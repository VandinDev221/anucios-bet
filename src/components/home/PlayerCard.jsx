import React from 'react';
import { motion } from 'framer-motion';

const PLACEHOLDER_IMG = "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80";

export default function PlayerCard({ player, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      id={`player-${player.rank}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="relative w-full min-h-[80vh] md:min-h-screen flex items-center overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-px bg-border/30" />
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-border/30" />
        {/* Rank watermark */}
        <div className={`absolute ${isEven ? 'right-8 md:right-20' : 'left-8 md:left-20'} top-1/2 -translate-y-1/2`}>
          <span className="font-heading font-black text-[12rem] md:text-[20rem] leading-none text-foreground/[0.03] select-none">
            {String(player.rank).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className={`relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-16 flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}>
        {/* Player Image */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full md:w-2/5 flex-shrink-0"
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={player.image_url || PLACEHOLDER_IMG}
              alt={player.name}
              className="w-full h-full object-cover grayscale contrast-125 brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            {/* Rank badge */}
            <div className="absolute top-4 left-4 flex items-baseline gap-1">
              <span className="font-mono text-xs text-primary/60">#</span>
              <span className="font-heading font-black text-5xl md:text-7xl text-primary leading-none">
                {String(player.rank).padStart(2, '0')}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Player Info */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full md:w-3/5"
        >
          {/* Nationality tag */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
              {player.nationality} · {player.position}
            </span>
          </div>

          {/* Player Name */}
          <h2 className="font-heading font-black text-3xl md:text-5xl lg:text-6xl uppercase leading-[0.95] tracking-tight mb-6">
            {player.name}
          </h2>

          {player.nickname && player.nickname !== player.name && (
            <p className="font-mono text-sm text-muted-foreground mb-4 italic">
              "{player.nickname}"
            </p>
          )}

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 md:gap-10 mb-8 py-4 border-y border-border/50">
            {player.goals > 0 && (
              <div className="flex flex-col">
                <span className="font-mono text-2xl md:text-3xl font-bold text-primary">{player.goals}</span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Gols</span>
              </div>
            )}
            {player.matches > 0 && (
              <div className="flex flex-col">
                <span className="font-mono text-2xl md:text-3xl font-bold text-foreground">{player.matches}</span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">Jogos</span>
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-body text-sm text-foreground">{player.clubs}</span>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase mt-1">Clubes</span>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            {player.description}
          </p>

          {/* Titles */}
          {player.titles && player.titles !== '-' && (
            <div className="flex items-start gap-3">
              <span className="font-mono text-xs text-primary tracking-widest uppercase whitespace-nowrap mt-0.5">Títulos:</span>
              <span className="font-body text-sm text-foreground/80">{player.titles}</span>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}