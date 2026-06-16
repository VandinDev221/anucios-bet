import React from 'react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2, MonitorPlay, LayoutDashboard, PanelTop, PanelBottom } from 'lucide-react';

const positionLabels = {
  hero: 'Após o Hero',
  between_players: 'Entre Jogadores',
  sidebar: 'Sidebar',
  footer: 'Rodapé',
};

const positionIcons = {
  hero: PanelTop,
  between_players: LayoutDashboard,
  sidebar: MonitorPlay,
  footer: PanelBottom,
};

const typeLabels = {
  banner: 'Banner',
  native: 'Nativo',
  video: 'Vídeo',
  custom_html: 'HTML',
};

export default function AdSlotCard({ adSlot, onEdit, onDelete, onToggle }) {
  const Icon = positionIcons[adSlot.position] || LayoutDashboard;

  return (
    <div className={`relative border rounded-sm p-5 transition-all ${
      adSlot.is_active ? 'border-primary/30 bg-card' : 'border-border/20 bg-secondary/30 opacity-60'
    }`}>
      {/* Active indicator */}
      <div className={`absolute top-3 right-3 w-2 h-2 rounded-full ${
        adSlot.is_active ? 'bg-accent animate-pulse' : 'bg-muted-foreground/30'
      }`} />

      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 flex items-center justify-center rounded-sm ${
          adSlot.is_active ? 'bg-primary/10' : 'bg-secondary'
        }`}>
          <Icon className={`w-5 h-5 ${adSlot.is_active ? 'text-primary' : 'text-muted-foreground'}`} />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-heading font-bold text-sm uppercase tracking-wide truncate">
            {adSlot.name}
          </h4>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              {positionLabels[adSlot.position]}
            </span>
            {adSlot.position === 'between_players' && adSlot.after_player_rank && (
              <>
                <span className="text-border">·</span>
                <span className="font-mono text-[10px] tracking-widest text-primary">
                  Após #{adSlot.after_player_rank}
                </span>
              </>
            )}
            <span className="text-border">·</span>
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              {typeLabels[adSlot.ad_type] || 'Banner'}
            </span>
          </div>

          {adSlot.ad_code && (
            <div className="mt-3 bg-secondary/50 rounded-sm p-2 max-h-16 overflow-hidden">
              <code className="font-mono text-[10px] text-muted-foreground break-all">
                {adSlot.ad_code.substring(0, 120)}...
              </code>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/20">
        <div className="flex items-center gap-3">
          <Switch
            checked={adSlot.is_active}
            onCheckedChange={(val) => onToggle(adSlot, val)}
          />
          <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            {adSlot.is_active ? 'Ativo' : 'Inativo'}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-primary"
            onClick={() => onEdit(adSlot)}
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(adSlot)}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}