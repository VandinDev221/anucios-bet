import React from 'react';
import { PLAYERS_DATA } from '@/lib/playersData';

export default function SitePreview({ adSlots }) {
  const activeAds = adSlots.filter(a => a.is_active);
  const heroAds = activeAds.filter(a => a.position === 'hero');
  const footerAds = activeAds.filter(a => a.position === 'footer');

  const adMap = {};
  activeAds.filter(a => a.position === 'between_players').forEach(ad => {
    if (ad.after_player_rank) {
      if (!adMap[ad.after_player_rank]) adMap[ad.after_player_rank] = [];
      adMap[ad.after_player_rank].push(ad);
    }
  });

  return (
    <div className="border border-border/30 rounded-sm bg-background/50 overflow-hidden">
      <div className="p-3 border-b border-border/20 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-accent/40" />
        </div>
        <span className="font-mono text-[10px] text-muted-foreground/50 tracking-wider ml-2">
          preview — futebol-lendas.com
        </span>
      </div>

      <div className="p-4 space-y-2 max-h-[500px] overflow-y-auto">
        {/* Hero blueprint */}
        <div className="h-20 border border-dashed border-primary/20 rounded-sm flex items-center justify-center bg-primary/5">
          <span className="font-mono text-[9px] tracking-widest text-primary/40 uppercase">Hero Section</span>
        </div>

        {heroAds.map(ad => (
          <div key={ad.id} className="h-8 border border-accent/30 rounded-sm flex items-center justify-center bg-accent/5">
            <span className="font-mono text-[8px] tracking-widest text-accent/60 uppercase truncate px-2">
              Ad: {ad.name}
            </span>
          </div>
        ))}

        {PLAYERS_DATA.map((player) => (
          <React.Fragment key={player.rank}>
            <div className="h-10 border border-border/20 rounded-sm flex items-center px-3 gap-3 bg-card/30">
              <span className="font-mono text-[10px] text-primary font-bold">
                #{String(player.rank).padStart(2, '0')}
              </span>
              <span className="font-heading text-[10px] uppercase tracking-wide text-foreground/60 truncate">
                {player.name}
              </span>
            </div>
            {adMap[player.rank]?.map(ad => (
              <div key={ad.id} className="h-8 border border-accent/30 rounded-sm flex items-center justify-center bg-accent/5">
                <span className="font-mono text-[8px] tracking-widest text-accent/60 uppercase truncate px-2">
                  Ad: {ad.name}
                </span>
              </div>
            ))}
          </React.Fragment>
        ))}

        {footerAds.map(ad => (
          <div key={ad.id} className="h-8 border border-accent/30 rounded-sm flex items-center justify-center bg-accent/5">
            <span className="font-mono text-[8px] tracking-widest text-accent/60 uppercase truncate px-2">
              Ad: {ad.name}
            </span>
          </div>
        ))}

        <div className="h-10 border border-dashed border-border/20 rounded-sm flex items-center justify-center bg-secondary/20">
          <span className="font-mono text-[9px] tracking-widest text-muted-foreground/30 uppercase">Footer</span>
        </div>
      </div>
    </div>
  );
}