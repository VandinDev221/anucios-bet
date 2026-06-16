# Anúncios Bet — Futebol Lendas

Site de ranking de jogadores estrangeiros no futebol brasileiro, com painel local para configurar slots de anúncios.

## Rodar localmente (sem Base44)

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

### Credenciais do admin (opcional)

Copie `.env.example` para `.env` e ajuste se quiser:

```
VITE_ADMIN_EMAIL=admin@local.dev
VITE_ADMIN_PASSWORD=admin123
```

Login em `/login` — o site público (`/` e `/admin/ads`) funciona sem autenticação.

### O que mudou

- **Dados dos jogadores**: arquivo estático `src/lib/playersData.js`
- **Anúncios (AdSlot)**: persistidos no `localStorage` do navegador
- **Autenticação**: login local simples (sem OAuth/Base44)

## Scripts

| Comando        | Descrição              |
|----------------|------------------------|
| `npm run dev`  | Servidor de desenvolvimento |
| `npm run build`| Build de produção      |
| `npm run preview` | Preview do build    |
