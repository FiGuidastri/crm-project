#!/bin/bash
set -e

echo "Aguardando PostgreSQL..."

# Usar Python para verificar conexão com banco
python << END
import sys
import time
import psycopg2
import os

max_retries = 30
retry = 0

while retry < max_retries:
    try:
        conn = psycopg2.connect(
            dbname=os.environ.get('POSTGRES_DB', 'crm_db'),
            user=os.environ.get('POSTGRES_USER', 'crm_user'),
            password=os.environ.get('POSTGRES_PASSWORD', 'crm_password'),
            host=os.environ.get('DATABASE_HOST', 'db'),
            port=os.environ.get('DATABASE_PORT', '5432')
        )
        conn.close()
        print("PostgreSQL está pronto!")
        sys.exit(0)
    except psycopg2.OperationalError:
        retry += 1
        print(f"Tentativa {retry}/{max_retries}... Aguardando PostgreSQL...")
        time.sleep(1)

print("Não foi possível conectar ao PostgreSQL")
sys.exit(1)
END

# Executar migrações
echo "Executando migrações..."
python manage.py migrate --noinput

# Coletar arquivos estáticos
echo "Coletando arquivos estáticos..."
python manage.py collectstatic --noinput

# Criar superusuário se não existir
echo "Verificando superusuário..."
python manage.py shell << END
from django.contrib.auth.models import User
import os

username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'admin')
email = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'admin@example.com')
password = os.environ.get('DJANGO_SUPERUSER_PASSWORD', 'admin123')

if not User.objects.filter(username=username).exists():
    User.objects.create_superuser(username, email, password)
    print(f'Superusuário {username} criado.')
else:
    print(f'Superusuário {username} já existe.')
END

# Iniciar Gunicorn
echo "Iniciando servidor Gunicorn..."
exec gunicorn core.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers 3 \
    --timeout 120 \
    --access-logfile - \
    --error-logfile - \
    --log-level info
