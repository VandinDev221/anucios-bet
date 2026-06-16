import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-background/90 backdrop-blur-xl border-b border-border/30' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary flex items-center justify-center">
            <span className="font-heading font-black text-sm text-primary-foreground">F</span>
          </div>
          <span className="font-heading font-bold text-sm uppercase tracking-[0.15em] hidden sm:block">
            Futebol Lendas
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors uppercase">
            Ranking
          </Link>
          <Link to="/admin/ads" className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors uppercase">
            Config
          </Link>
        </nav>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/30 px-6 py-6"
          >
            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="font-mono text-sm tracking-widest text-foreground uppercase"
              >
                Ranking
              </Link>
              <Link
                to="/admin/ads"
                onClick={() => setMenuOpen(false)}
                className="font-mono text-sm tracking-widest text-foreground uppercase"
              >
                Configurar Anúncios
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}