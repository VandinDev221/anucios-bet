import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

function getScrollPercent() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight,
  ) - window.innerHeight;

  if (scrollHeight <= 0) return 0;
  return (scrollTop / scrollHeight) * 100;
}

export default function PopupAdOverlay({ adSlots }) {
  const [visible, setVisible] = useState(false);
  const [currentAd, setCurrentAd] = useState(null);
  const shownRef = useRef(false);

  const popupAds = adSlots.filter(a => a.is_active && a.position === 'popup_overlay');
  const activeAd = popupAds[0] ?? null;

  useEffect(() => {
    shownRef.current = false;
    setVisible(false);
    setCurrentAd(activeAd);

    if (!activeAd) return;

    const scrollPercent = Number(activeAd.popup_scroll_percent) || 0;
    const delaySeconds = activeAd.popup_delay_seconds ?? 3;

    const showPopup = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      setVisible(true);
    };

    if (scrollPercent > 0) {
      const handleScroll = () => {
        if (getScrollPercent() >= scrollPercent) {
          showPopup();
        }
      };

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll, { passive: true });

      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      };
    }

    const timer = setTimeout(showPopup, delaySeconds * 1000);
    return () => clearTimeout(timer);
  }, [activeAd?.id, activeAd?.popup_scroll_percent, activeAd?.popup_delay_seconds]);

  if (!currentAd) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setVisible(false); }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-lg bg-card border border-border/50 shadow-2xl"
          >
            <button
              onClick={() => setVisible(false)}
              className="absolute -top-3 -right-3 z-10 w-7 h-7 bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="absolute top-2 left-3">
              <span className="font-mono text-[9px] tracking-widest text-muted-foreground/40 uppercase">
                Publicidade
              </span>
            </div>

            <div className="pt-8 pb-4 px-4">
              {currentAd.fallback_image_url ? (
                <a
                  href={currentAd.fallback_link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setVisible(false)}
                >
                  <img
                    src={currentAd.fallback_image_url}
                    alt={currentAd.name}
                    className="w-full h-auto max-h-[400px] object-contain"
                  />
                </a>
              ) : currentAd.ad_code ? (
                <div
                  className="min-h-[250px] flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: currentAd.ad_code }}
                />
              ) : (
                <div className="min-h-[250px] border border-dashed border-border/30 flex flex-col items-center justify-center gap-3">
                  <span className="font-heading font-bold text-2xl uppercase text-primary">
                    {currentAd.name}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/40 tracking-widest uppercase">
                    Espaço Publicitário
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-border/20 px-4 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                <span className="font-mono text-[9px] tracking-widest text-muted-foreground/40 uppercase">
                  Futebol Lendas
                </span>
              </div>
              <button
                onClick={() => setVisible(false)}
                className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-foreground uppercase transition-colors"
              >
                Fechar ×
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
