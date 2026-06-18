import { PLAYERS_DATA } from '@/lib/playersData';

const AD_SLOTS_KEY = 'anuncios_bet_ad_slots';
const AUTH_TOKEN_KEY = 'anuncios_bet_auth_token';
const AUTH_USER_KEY = 'anuncios_bet_auth_user';

function getLocalAdSlots() {
  const stored = localStorage.getItem(AD_SLOTS_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveLocalAdSlots(slots) {
  localStorage.setItem(AD_SLOTS_KEY, JSON.stringify(slots));
}

function getStoredUser() {
  const raw = localStorage.getItem(AUTH_USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

function clearAuth() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

function setAuth(user, token) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}

function localAuthError(message, status = 401) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function navigateTo(path) {
  window.location.hash = path;
}

function generateId() {
  return crypto.randomUUID();
}

function useLocalFallback() {
  return import.meta.env.DEV;
}

async function apiFetch(path, options = {}) {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(path, { ...options, headers });

  if (!response.ok) {
    const error = new Error('Falha na requisição');
    error.status = response.status;
    try {
      const data = await response.json();
      error.message = data.error || error.message;
    } catch {
      // ignore parse errors
    }
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}

function isLocalToken(token) {
  return !token || token === 'local-token';
}

async function listAdSlots() {
  try {
    return await apiFetch('/api/ad-slots');
  } catch (error) {
    if (useLocalFallback()) return getLocalAdSlots();
    if (error.status === 500 || error.status === 503) return [];
    throw error;
  }
}

async function createAdSlot(data) {
  try {
    return await apiFetch('/api/ad-slots', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  } catch (error) {
    if (!useLocalFallback()) throw error;
    const slots = getLocalAdSlots();
    const newSlot = { ...data, id: generateId() };
    slots.push(newSlot);
    saveLocalAdSlots(slots);
    return newSlot;
  }
}

async function updateAdSlot(id, data) {
  try {
    return await apiFetch(`/api/ad-slots/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  } catch (error) {
    if (!useLocalFallback()) throw error;
    const slots = getLocalAdSlots();
    const index = slots.findIndex((slot) => slot.id === id);
    if (index === -1) throw new Error('Anúncio não encontrado');
    slots[index] = { ...slots[index], ...data, id };
    saveLocalAdSlots(slots);
    return slots[index];
  }
}

async function deleteAdSlot(id) {
  try {
    return await apiFetch(`/api/ad-slots/${id}`, { method: 'DELETE' });
  } catch (error) {
    if (!useLocalFallback()) throw error;
    saveLocalAdSlots(getLocalAdSlots().filter((slot) => slot.id !== id));
  }
}

export const api = {
  entities: {
    Player: {
      list: async () => PLAYERS_DATA,
    },
    AdSlot: {
      list: listAdSlots,
      create: createAdSlot,
      update: updateAdSlot,
      delete: deleteAdSlot,
    },
  },
  auth: {
    me: async () => {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      if (isLocalToken(token)) {
        if (token === 'local-token' && !import.meta.env.DEV) {
          clearAuth();
        }
        throw localAuthError('Não autenticado');
      }

      try {
        return await apiFetch('/api/auth/me');
      } catch (error) {
        if (error.status === 401 && !import.meta.env.DEV) {
          clearAuth();
        }
        if (useLocalFallback()) {
          const user = getStoredUser();
          if (user) return user;
        }
        throw localAuthError('Não autenticado');
      }
    },
    setToken: () => {
      const user = getStoredUser();
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      if (user && token) setAuth(user, token);
    },
    loginViaEmailPassword: async (email, password) => {
      try {
        const result = await apiFetch('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        setAuth(result.user, result.token);
        return result.user;
      } catch (error) {
        if (!useLocalFallback()) throw error;

        const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@local.dev';
        const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

        if (email === adminEmail && password === adminPassword) {
          const user = { id: '1', email, role: 'admin', full_name: 'Admin' };
          setAuth(user, 'local-token');
          return user;
        }

        throw new Error('E-mail ou senha inválidos');
      }
    },
    logout: (redirectUrl) => {
      clearAuth();
      if (redirectUrl) {
        navigateTo('/login');
      }
    },
    redirectToLogin: (returnUrl) => {
      const params = returnUrl ? `?return=${encodeURIComponent(returnUrl)}` : '';
      navigateTo(`/login${params}`);
    },
    loginWithProvider: () => {
      throw new Error('Login com Google não disponível no modo local');
    },
    register: async () => {
      throw new Error('Registro não disponível no modo local');
    },
    verifyOtp: async () => {
      throw new Error('Verificação OTP não disponível no modo local');
    },
    resendOtp: async () => {
      throw new Error('Reenvio de OTP não disponível no modo local');
    },
    resetPasswordRequest: async () => {
      throw new Error('Recuperação de senha não disponível no modo local');
    },
    resetPassword: async () => {
      throw new Error('Redefinição de senha não disponível no modo local');
    },
  },
};
