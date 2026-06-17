import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { X } from 'lucide-react';

export default function AdSlotForm({ adSlot, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: adSlot?.name || '',
    position: adSlot?.position || 'between_players',
    after_player_rank: adSlot?.after_player_rank || 5,
    popup_delay_seconds: adSlot?.popup_delay_seconds ?? 3,
    popup_scroll_percent: adSlot?.popup_scroll_percent ?? 0,
    ad_code: adSlot?.ad_code || '',
    is_active: adSlot?.is_active !== undefined ? adSlot.is_active : true,
    ad_type: adSlot?.ad_type || 'banner',
    fallback_image_url: adSlot?.fallback_image_url || '',
    fallback_link: adSlot?.fallback_link || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="bg-card border border-border rounded-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wide">
          {adSlot ? 'Editar Anúncio' : 'Novo Anúncio'}
        </h3>
        <button onClick={onCancel} className="text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Nome do Slot</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ex: Banner Topo"
              className="bg-secondary border-border font-body"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Posição</Label>
            <Select value={form.position} onValueChange={(v) => setForm({ ...form, position: v })}>
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hero">Após o Hero</SelectItem>
                <SelectItem value="between_players">Entre Jogadores</SelectItem>
                <SelectItem value="popup_overlay">Popup / Overlay Central</SelectItem>
                <SelectItem value="sticky_bottom">Sticky Inferior</SelectItem>
                <SelectItem value="sidebar">Sidebar</SelectItem>
                <SelectItem value="footer">Rodapé</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {form.position === 'between_players' && (
          <div className="space-y-2">
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Exibir após jogador nº
            </Label>
            <Input
              type="number"
              min={1}
              max={15}
              value={form.after_player_rank}
              onChange={(e) => setForm({ ...form, after_player_rank: parseInt(e.target.value) || 1 })}
              className="bg-secondary border-border font-mono w-32"
            />
          </div>
        )}

        {form.position === 'popup_overlay' && (
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                Aparecer após (segundos)
              </Label>
              <Input
                type="number"
                min={0}
                max={60}
                value={form.popup_delay_seconds ?? 3}
                onChange={(e) => setForm({ ...form, popup_delay_seconds: parseInt(e.target.value) || 0 })}
                className="bg-secondary border-border font-mono w-32"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
                Aparecer após scroll (%)
              </Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={form.popup_scroll_percent ?? 0}
                onChange={(e) => setForm({ ...form, popup_scroll_percent: parseInt(e.target.value) || 0 })}
                className="bg-secondary border-border font-mono w-32"
                placeholder="0 = usar delay"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Tipo de Anúncio</Label>
            <Select value={form.ad_type} onValueChange={(v) => setForm({ ...form, ad_type: v })}>
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="banner">Banner</SelectItem>
                <SelectItem value="native">Nativo</SelectItem>
                <SelectItem value="video">Vídeo</SelectItem>
                <SelectItem value="custom_html">HTML Personalizado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4 pt-6">
            <Switch
              checked={form.is_active}
              onCheckedChange={(v) => setForm({ ...form, is_active: v })}
            />
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              {form.is_active ? 'Ativo' : 'Inativo'}
            </Label>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
            Código do Anúncio (HTML/Script)
          </Label>
          <Textarea
            value={form.ad_code}
            onChange={(e) => setForm({ ...form, ad_code: e.target.value })}
            placeholder="Cole aqui o código do Google Ad Manager, Header Bidding, ou HTML personalizado..."
            className="bg-secondary border-border font-mono text-xs min-h-[120px]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Imagem Fallback (URL)
            </Label>
            <Input
              value={form.fallback_image_url}
              onChange={(e) => setForm({ ...form, fallback_image_url: e.target.value })}
              placeholder="https://..."
              className="bg-secondary border-border font-body text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Link Fallback (URL)
            </Label>
            <Input
              value={form.fallback_link}
              onChange={(e) => setForm({ ...form, fallback_link: e.target.value })}
              placeholder="https://..."
              className="bg-secondary border-border font-body text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-border/30">
          <Button type="button" variant="outline" onClick={onCancel} className="font-mono text-xs uppercase tracking-widest">
            Cancelar
          </Button>
          <Button type="submit" className="font-mono text-xs uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90">
            Salvar
          </Button>
        </div>
      </form>
    </div>
  );
}