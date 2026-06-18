import { requireAuth } from '../lib/auth.js';
import { getAdSlots, isStorageConfigured, saveAdSlots } from '../lib/storage.js';

const STORAGE_ERROR = 'Armazenamento não configurado. Adicione Upstash Redis na Vercel.';

export default async function handler(req, res) {
  const { id } = req.query;

  try {
    if (req.method === 'PUT') {
      if (!requireAuth(req, res)) return;

      if (!isStorageConfigured()) {
        return res.status(503).json({ error: STORAGE_ERROR });
      }

      const slots = await getAdSlots();
      const index = slots.findIndex((slot) => slot.id === id);
      if (index === -1) {
        return res.status(404).json({ error: 'Anúncio não encontrado' });
      }

      slots[index] = { ...slots[index], ...req.body, id };
      await saveAdSlots(slots);
      return res.status(200).json(slots[index]);
    }

    if (req.method === 'DELETE') {
      if (!requireAuth(req, res)) return;

      if (!isStorageConfigured()) {
        return res.status(503).json({ error: STORAGE_ERROR });
      }

      const slots = await getAdSlots();
      const nextSlots = slots.filter((slot) => slot.id !== id);
      if (nextSlots.length === slots.length) {
        return res.status(404).json({ error: 'Anúncio não encontrado' });
      }

      await saveAdSlots(nextSlots);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'Método não permitido' });
  } catch (error) {
    console.error('ad-slots/[id] error:', error);

    if (error.message === 'STORAGE_NOT_CONFIGURED') {
      return res.status(503).json({ error: STORAGE_ERROR });
    }

    return res.status(500).json({ error: 'Erro ao processar anúncio' });
  }
}
