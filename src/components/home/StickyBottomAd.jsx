import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function StickyBottomAd({ adSlots }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const stickyAds = adSlots.filter(a => a.is_active && a.position === 'sticky_bottom');
  const ad = stickyAds[0];

  useEffect(() => {
    if (!ad || dismissed) return;
    const handleScroll = () => {
      if (window.scrollY > 400 && !dismissed) setVisible(true);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ad, dismissed]);

  if (!ad) return null;

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-[90] flex justify-center"
        >
          <div className="relative w-full max-w-4xl mx-auto bg-card border-t border-border/50 shadow-2xl">
            {/* Label */}
            <span className="absolute top-1 left-3 font-mono text-[9px] tracking-widest text-muted-foreground/40 uppercase">
              Publicidade
            </span>
            {/* Close */}
            <button
              onClick={() => { setDismissed(true); setVisible(false); }}
              className="absolute top-1 right-2 w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-10"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="pt-5 pb-2 px-4">
              {ad.fallback_image_url ? (
                <a
                  href={ad.fallback_link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={ad.fallback_image_url}
                    alt={ad.name}
                    className="w-full h-auto max-h-[90px] object-contain mx-auto"
                  />
                </a>
              ) : ad.ad_code ? (
                <div dangerouslySetInnerHTML={{ __html: ad.ad_code }} className="min-h-[60px] flex items-center justify-center" />
              ) : (
                <div className="h-[60px] flex items-center justify-center border border-dashed border-border/30">
                  <span className="font-mono text-xs text-muted-foreground/30 tracking-widest uppercase">{ad.name}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}