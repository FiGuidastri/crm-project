FROM python:3.11-slim

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /app

# Copiar requirements
COPY requirements.txt .

# Instalar dependências Python (psycopg2-binary já vem compilado)
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt && \
    pip install --no-cache-dir gunicorn==21.2.0 psycopg2-binary==2.9.9

# Copiar aplicação
COPY . .

# Criar diretórios
RUN mkdir -p /app/staticfiles /app/mediafiles

EXPOSE 8000

# Copiar e dar permissão ao entrypoint
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
