import { createToken } from '../lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { email, password } = req.body || {};
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@local.dev';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ error: 'E-mail ou senha inválidos' });
  }

  const user = { id: '1', email, role: 'admin', full_name: 'Admin' };
  const token = createToken(user);

  return res.status(200).json({ user, token });
}
