# Guia de Deploy Gratuito — Arceus Web IDE

Este projeto é composto por dois serviços independentes que funcionam juntos:

1. **Backend (`backend/`)**: API **FastAPI + WebSocket (`WS /api/ws/run`)** em Python 3.13.
   - **Hospedagem recomendada:** **Render (Web Service — plano Free)** usando Docker (`render.yaml` / `backend/Dockerfile`), sem necessidade de cartão de crédito.
2. **Frontend (`frontend/`)**: Web IDE estática em **React + Vite + TypeScript**.
   - **Hospedagem recomendada:** **Cloudflare Pages (plano Free)**, com CDN global, HTTPS automático e builds ilimitados gratuitos.

---

## Pré-requisito: Branch no GitHub

Atualmente as alterações mais recentes do frontend estão na branch `feature/frontend`.
Antes de conectar o repositório no Render e na Cloudflare, escolha uma das opções:

- **Recomendado:** mesclar `feature/frontend` na `main` (via Pull Request ou `git merge`) e fazer `git push` para `origin/main`.
- **Alternativa:** apontar tanto o Render quanto o Cloudflare Pages diretamente para a branch `feature/frontend`.

---

## Parte 1 — Subir o Backend no Render (Grátis)

O arquivo [`render.yaml`](render.yaml) na raiz do repositório já configura o serviço automaticamente usando [`backend/Dockerfile`](backend/Dockerfile).

### Opção A: Via Blueprint (`render.yaml`) — Mais rápido
1. Acesse [dashboard.render.com](https://dashboard.render.com/) e faça login com sua conta **GitHub**.
2. Clique em **New +** -> **Blueprint**.
3. Selecione o repositório `Eduardo-Bomfim/Arceus-web` e a branch desejada (`main` ou `feature/frontend`).
4. O Render detectará o serviço `arceus-api` com plano **`Free`**, runtime **`Docker`** e health check em `/health`.
5. Clique em **Apply** e aguarde o build da imagem Docker.

### Opção B: Criação Manual do Web Service
1. No Render, clique em **New +** -> **Web Service** e conecte `Eduardo-Bomfim/Arceus-web`.
2. Configure:
   - **Name:** `arceus-api`
   - **Language / Runtime:** `Docker`
   - **Root Directory:** *(deixe em branco)*
   - **Dockerfile Path:** `backend/Dockerfile`
   - **Docker Build Context Directory:** `backend`
   - **Instance Type:** `Free`
   - **Health Check Path:** `/health`
3. Em **Environment Variables**, adicione (opcional, já há padrões em `backend/app/config.py`):
   - `MAX_STEPS` = `100000`
   - `EXECUTION_TIMEOUT_SECONDS` = `10.0`
   - `CORS_ORIGINS` = `*` *(após publicar o frontend, você pode restringir para a URL do `.pages.dev`)*

### Validar o Backend
Após o deploy concluir, acesse a URL gerada pelo Render (ex.: `https://arceus-api.onrender.com/health`). A resposta esperada é:
```json
{"status":"ok","compiler":"arceus","python":"3.13.x"}
```

> **Observação sobre Cold Start:** No plano gratuito do Render, a instância hiberna após ~15 minutos sem tráfego e leva ~30–60s para acordar na primeira requisição. A própria Web IDE já possui polling automático em `/health` com indicador visual (*Acordando servidor...*).

---

## Parte 2 — Subir o Frontend no Cloudflare Pages (Grátis)

1. Acesse [dash.cloudflare.com](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Selecione o repositório `Eduardo-Bomfim/Arceus-web` e a branch (`main` ou `feature/frontend`).
3. Configure o build:
   - **Project name:** `arceus-web` *(gera `https://arceus-web.pages.dev`)*
   - **Production branch:** `main` *(ou `feature/frontend`)*
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Em **Environment variables** (para **Production** e **Preview**), adicione:
   - `VITE_API_URL` = `https://arceus-api.onrender.com` *(substitua pela URL exata do seu serviço no Render, sem `/` no final)*
   - `NODE_VERSION` = `22` *(Vite 8 exige Node `^20.19.0 || >=22.12.0`; o arquivo `frontend/.node-version` também define `22`)*
5. Clique em **Save and Deploy**.

---

## Parte 3 — Ajustes Finais e Segurança (Opcional)

1. Depois que o Cloudflare Pages publicar sua URL (ex.: `https://arceus-web.pages.dev`), você pode restringir o CORS no Render em **Environment** -> `CORS_ORIGINS`:
   ```text
   https://arceus-web.pages.dev,http://localhost:5173
   ```
   *(Mantenha `CORS_ORIGIN_REGEX=https://.*\.arceus-web\.pages\.dev` para que deploy previews também funcionem.)*
2. Teste na Web IDE publicada:
   - Status da API na barra inferior deve ficar **Online** (`arceus • Python 3.13.x`).
   - Execute um programa com `leia` e `escreva` no terminal para confirmar que o **WebSocket (`wss://`)** está conectando normalmente.
