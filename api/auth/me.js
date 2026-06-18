import { getAuthUser } from '../lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Não autenticado' });
  }

  return res.status(200).json({
    id: '1',
    email: user.email,
    role: user.role,
    full_name: user.full_name,
  });
}
