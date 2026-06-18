# Anúncios Bet — Futebol Lendas

Site com vitrine esportiva e painel para configurar slots de anúncios.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

No desenvolvimento local, os anúncios ficam no `localStorage` do navegador.

## Deploy na Vercel (anúncios compartilhados)

Os anúncios precisam ficar em um banco compartilhado para todos os visitantes verem a mesma configuração.

### 1. Criar Redis na Vercel

No painel do projeto:

1. Vá em **Marketplace** → **Storage** → **Upstash Redis**
2. Instale e conecte ao projeto

A Vercel injeta automaticamente `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`.

### 2. Configurar variáveis de ambiente

No projeto Vercel, adicione:

```
ADMIN_EMAIL=seu-email@exemplo.com
ADMIN_PASSWORD=sua-senha-forte
ADMIN_JWT_SECRET=uma-chave-secreta-longa
```

### 3. Fazer deploy

```bash
npm run build
```

Ou conecte o repositório GitHub na Vercel.

### Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Site público |
| `/#/login` | Login do admin |
| `/#/admin/ads` | Painel protegido |

### Por que antes só você via os anúncios?

Os anúncios estavam salvos no `localStorage` do seu navegador. Cada visitante tinha um armazenamento separado. Agora, em produção, eles ficam na API `/api/ad-slots` com **Upstash Redis**.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Desenvolvimento local |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
