import crypto from 'crypto';

function getSecret() {
  return process.env.ADMIN_JWT_SECRET || process.env.ADMIN_PASSWORD || 'change-me-in-production';
}

export function createToken(user) {
  const payload = {
    email: user.email,
    role: user.role,
    full_name: user.full_name,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifyToken(token) {
  if (!token) return null;

  const raw = token.startsWith('Bearer ') ? token.slice(7) : token;
  const [body, sig] = raw.split('.');
  if (!body || !sig) return null;

  const expected = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
  if (sig !== expected) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getAuthUser(req) {
  const header = req.headers.authorization || req.headers.Authorization;
  return verifyToken(header);
}

export function requireAuth(req, res) {
  const user = getAuthUser(req);
  if (!user) {
    res.status(401).json({ error: 'Não autorizado' });
    return null;
  }
  return user;
}
