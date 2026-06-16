import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/api/apiClient';
import { PLAYERS_DATA } from '@/lib/playersData';
import HeroSection from '@/components/home/HeroSection';
import PlayerCard from '@/components/home/PlayerCard';
import AdBlock from '@/components/home/AdBlock';
import SiteHeader from '@/components/home/SiteHeader';
import SiteFooter from '@/components/home/SiteFooter';
import PopupAdOverlay from '@/components/home/PopupAdOverlay';
import StickyBottomAd from '@/components/home/StickyBottomAd';
import RelatedArticles from '@/components/home/RelatedArticles';

export default function Home() {
  const { data: dbPlayers } = useQuery({
    queryKey: ['players'],
    queryFn: () => api.entities.Player.list(),
    initialData: [],
  });

  const { data: adSlots } = useQuery({
    queryKey: ['adSlots'],
    queryFn: () => api.entities.AdSlot.list(),
    initialData: [],
  });

  // Merge DB players with static data - DB overrides static
  const players = useMemo(() => {
    if (dbPlayers.length > 0) {
      const dbMap = {};
      dbPlayers.forEach(p => { dbMap[p.rank] = p; });
      return PLAYERS_DATA.map(p => dbMap[p.rank] || p).sort((a, b) => a.rank - b.rank);
    }
    return PLAYERS_DATA;
  }, [dbPlayers]);

  // Build ad map: after_player_rank -> adSlot
  const adMap = useMemo(() => {
    const map = {};
    adSlots.filter(a => a.is_active && a.position === 'between_players').forEach(ad => {
      if (ad.after_player_rank) {
        if (!map[ad.after_player_rank]) map[ad.after_player_rank] = [];
        map[ad.after_player_rank].push(ad);
      }
    });
    return map;
  }, [adSlots]);

  const heroAds = adSlots.filter(a => a.is_active && a.position === 'hero');
  const footerAds = adSlots.filter(a => a.is_active && a.position === 'footer');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <HeroSection />

      {/* Hero Ads */}
      {heroAds.map(ad => (
        <AdBlock key={ad.id} adSlot={ad} />
      ))}

      {/* Players List */}
      <main className="relative">
        {/* Decorative side lines */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/20 to-transparent hidden lg:block ml-8" />
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/20 to-transparent hidden lg:block mr-8" />

        {players.map((player, index) => (
          <React.Fragment key={player.rank}>
            <PlayerCard player={player} index={index} />
            {/* Insert ads after specific players */}
            {adMap[player.rank]?.map(ad => (
              <AdBlock key={ad.id} adSlot={ad} />
            ))}
            {/* Separator */}
            {index < players.length - 1 && (
              <div className="w-full px-6 md:px-16">
                <div className="max-w-7xl mx-auto h-px bg-gradient-to-r from-transparent via-border/30 to-transparent" />
              </div>
            )}
          </React.Fragment>
        ))}
      </main>

      {/* Footer Ads */}
      {footerAds.map(ad => (
        <AdBlock key={ad.id} adSlot={ad} />
      ))}

      <RelatedArticles />

      <SiteFooter />
      <PopupAdOverlay adSlots={adSlots} />
      <StickyBottomAd adSlots={adSlots} />
    </div>
  );
}