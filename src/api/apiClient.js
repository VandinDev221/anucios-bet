import { PLAYERS_DATA } from '@/lib/playersData';

const AD_SLOTS_KEY = 'anuncios_bet_ad_slots';
const AUTH_TOKEN_KEY = 'anuncios_bet_auth_token';
const AUTH_USER_KEY = 'anuncios_bet_auth_user';

function generateId() {
  return crypto.randomUUID();
}

function getAdSlots() {
  const stored = localStorage.getItem(AD_SLOTS_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveAdSlots(slots) {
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

function setAuth(user) {
  localStorage.setItem(AUTH_TOKEN_KEY, 'local-token');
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

export const api = {
  entities: {
    Player: {
      list: async () => PLAYERS_DATA,
    },
    AdSlot: {
      list: async () => getAdSlots(),
      create: async (data) => {
        const slots = getAdSlots();
        const newSlot = { ...data, id: generateId() };
        slots.push(newSlot);
        saveAdSlots(slots);
        return newSlot;
      },
      update: async (id, data) => {
        const slots = getAdSlots();
        const index = slots.findIndex((s) => s.id === id);
        if (index === -1) throw new Error('Anúncio não encontrado');
        slots[index] = { ...slots[index], ...data, id };
        saveAdSlots(slots);
        return slots[index];
      },
      delete: async (id) => {
        saveAdSlots(getAdSlots().filter((s) => s.id !== id));
      },
    },
  },
  auth: {
    me: async () => {
      if (!localStorage.getItem(AUTH_TOKEN_KEY)) {
        throw localAuthError('Não autenticado');
      }
      const user = getStoredUser();
      if (!user) throw localAuthError('Não autenticado');
      return user;
    },
    setToken: () => {
      const user = getStoredUser();
      if (user) setAuth(user);
    },
    loginViaEmailPassword: async (email, password) => {
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@local.dev';
      const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

      if (email === adminEmail && password === adminPassword) {
        const user = { id: '1', email, role: 'admin', full_name: 'Admin' };
        setAuth(user);
        return user;
      }

      throw new Error('E-mail ou senha inválidos');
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
