import { requireAuth } from './lib/auth.js';
import { getAdSlots, saveAdSlots } from './lib/storage.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const slots = await getAdSlots();
    return res.status(200).json(slots);
  }

  if (req.method === 'POST') {
    if (!requireAuth(req, res)) return;

    const slots = await getAdSlots();
    const newSlot = { ...req.body, id: crypto.randomUUID() };
    slots.push(newSlot);
    await saveAdSlots(slots);
    return res.status(201).json(newSlot);
  }

  return res.status(405).json({ error: 'Método não permitido' });
}
