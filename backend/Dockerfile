FROM python:3.13-slim

# Instalar git para dependências instaladas via repositório Git (arceus)
RUN apt-get update \
    && apt-get install -y --no-install-recommends git \
    && rm -rf /var/lib/apt/lists/*

# Instalar uv oficial
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    PATH="/app/.venv/bin:$PATH"

# Instalar dependências primeiro para aproveitar cache de camadas
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

# Copiar código da aplicação
COPY main.py ./
COPY app ./app

EXPOSE 8000

CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]
