import React, { useEffect, useRef } from 'react';

export default function AdBlock({ adSlot }) {
  const adRef = useRef(null);

  useEffect(() => {
    if (adSlot?.ad_code && adRef.current) {
      // Inject ad code safely
      const container = adRef.current;
      container.innerHTML = '';
      
      if (adSlot.ad_type === 'custom_html') {
        container.innerHTML = adSlot.ad_code;
        // Execute any scripts in the injected HTML
        const scripts = container.querySelectorAll('script');
        scripts.forEach(script => {
          const newScript = document.createElement('script');
          if (script.src) {
            newScript.src = script.src;
          } else {
            newScript.textContent = script.textContent;
          }
          script.parentNode.replaceChild(newScript, script);
        });
      }
    }
  }, [adSlot?.ad_code, adSlot?.ad_type]);

  if (!adSlot || !adSlot.is_active) return null;

  // If there's a fallback image, show it as a styled banner
  if (adSlot.fallback_image_url || (!adSlot.ad_code && adSlot.fallback_link)) {
    return (
      <div className="w-full py-8 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden border border-border/30 bg-secondary/30">
            <span className="absolute top-2 right-3 font-mono text-[9px] tracking-widest text-muted-foreground/40 uppercase">
              Publicidade
            </span>
            <a
              href={adSlot.fallback_link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              {adSlot.fallback_image_url ? (
                <img
                  src={adSlot.fallback_image_url}
                  alt={adSlot.name || "Publicidade"}
                  className="w-full h-auto max-h-[250px] object-contain mx-auto"
                />
              ) : (
                <div className="h-[90px] flex items-center justify-center">
                  <span className="font-mono text-xs text-muted-foreground/30">Espaço Publicitário</span>
                </div>
              )}
            </a>
          </div>
        </div>
      </div>
    );
  }

  // If ad_code exists, inject it
  if (adSlot.ad_code) {
    return (
      <div className="w-full py-8 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden border border-border/30 bg-secondary/30">
            <span className="absolute top-2 right-3 font-mono text-[9px] tracking-widest text-muted-foreground/40 uppercase z-10">
              Publicidade
            </span>
            <div ref={adRef} className="min-h-[90px] flex items-center justify-center" />
          </div>
        </div>
      </div>
    );
  }

  // Empty placeholder
  return (
    <div className="w-full py-6 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="h-[90px] border border-dashed border-border/20 flex items-center justify-center">
          <span className="font-mono text-[10px] text-muted-foreground/20 tracking-widest uppercase">
            {adSlot.name || "Publicidade"}
          </span>
        </div>
      </div>
    </div>
  );
}