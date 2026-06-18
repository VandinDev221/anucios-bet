import { requireAuth } from './lib/auth.js';
import { getAdSlots, isStorageConfigured, saveAdSlots } from './lib/storage.js';

const STORAGE_ERROR = 'Armazenamento não configurado. Adicione Upstash Redis na Vercel.';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const slots = await getAdSlots();
      return res.status(200).json(slots);
    }

    if (req.method === 'POST') {
      if (!requireAuth(req, res)) return;

      if (!isStorageConfigured()) {
        return res.status(503).json({ error: STORAGE_ERROR });
      }

      const slots = await getAdSlots();
      const newSlot = { ...req.body, id: crypto.randomUUID() };
      slots.push(newSlot);
      await saveAdSlots(slots);
      return res.status(201).json(newSlot);
    }

    return res.status(405).json({ error: 'Método não permitido' });
  } catch (error) {
    console.error('ad-slots error:', error);

    if (req.method === 'GET') {
      return res.status(200).json([]);
    }

    if (error.message === 'STORAGE_NOT_CONFIGURED') {
      return res.status(503).json({ error: STORAGE_ERROR });
    }

    return res.status(500).json({ error: 'Erro ao processar anúncios' });
  }
}
