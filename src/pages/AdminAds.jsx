import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/api/apiClient';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus, ArrowLeft, Zap } from 'lucide-react';
import AdSlotForm from '@/components/admin/AdSlotForm';
import AdSlotCard from '@/components/admin/AdSlotCard';
import SitePreview from '@/components/admin/SitePreview';

export default function AdminAds() {
  const [showForm, setShowForm] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const queryClient = useQueryClient();

  const { data: adSlots, isLoading } = useQuery({
    queryKey: ['adSlots'],
    queryFn: () => api.entities.AdSlot.list(),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => api.entities.AdSlot.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adSlots'] });
      setShowForm(false);
      setEditingSlot(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => api.entities.AdSlot.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adSlots'] });
      setShowForm(false);
      setEditingSlot(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.entities.AdSlot.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['adSlots'] }),
  });

  const handleSave = (formData) => {
    if (editingSlot) {
      updateMutation.mutate({ id: editingSlot.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleToggle = (adSlot, isActive) => {
    updateMutation.mutate({ id: adSlot.id, data: { is_active: isActive } });
  };

  const handleEdit = (adSlot) => {
    setEditingSlot(adSlot);
    setShowForm(true);
  };

  const handleDelete = (adSlot) => {
    deleteMutation.mutate(adSlot.id);
  };

  const activeCount = adSlots.filter(a => a.is_active).length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <div className="border-b border-border/30 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-heading font-bold text-sm uppercase tracking-[0.15em]">
                Configuração de Anúncios
              </h1>
              <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase">
                Ad Command Deck
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-sm">
              <Zap className="w-3.5 h-3.5 text-accent" />
              <span className="font-mono text-[10px] tracking-widest text-foreground">
                {activeCount} ativo{activeCount !== 1 ? 's' : ''}
              </span>
            </div>
            <Button
              onClick={() => { setEditingSlot(null); setShowForm(true); }}
              className="font-mono text-xs uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90"
              size="sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Novo Anúncio
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {showForm && (
              <AdSlotForm
                adSlot={editingSlot}
                onSave={handleSave}
                onCancel={() => { setShowForm(false); setEditingSlot(null); }}
              />
            )}

            {isLoading ? (
              <div className="flex items-center justify-center h-40">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            ) : adSlots.length === 0 ? (
              <div className="border border-dashed border-border/30 rounded-sm p-12 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-secondary/50 rounded-sm flex items-center justify-center">
                  <Zap className="w-6 h-6 text-muted-foreground/30" />
                </div>
                <p className="font-heading font-bold text-lg uppercase tracking-wide mb-2">
                  Nenhum anúncio configurado
                </p>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Adicione slots de anúncios para monetizar seu conteúdo.
                </p>
                <Button
                  onClick={() => { setEditingSlot(null); setShowForm(true); }}
                  className="font-mono text-xs uppercase tracking-widest"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Primeiro Anúncio
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adSlots.map(adSlot => (
                  <AdSlotCard
                    key={adSlot.id}
                    adSlot={adSlot}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggle={handleToggle}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Preview sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px flex-1 bg-border/20" />
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground/50 uppercase">
                  Preview do Site
                </span>
                <div className="h-px flex-1 bg-border/20" />
              </div>
              <SitePreview adSlots={adSlots} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}