import { requireAuth } from '../lib/auth.js';
import { getAdSlots, saveAdSlots } from '../lib/storage.js';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    if (!requireAuth(req, res)) return;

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

    const slots = await getAdSlots();
    const nextSlots = slots.filter((slot) => slot.id !== id);
    if (nextSlots.length === slots.length) {
      return res.status(404).json({ error: 'Anúncio não encontrado' });
    }

    await saveAdSlots(nextSlots);
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Método não permitido' });
}
