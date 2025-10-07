# 🚀 CRM System - Sistema de Gestão de Relacionamento com Clientes

Sistema completo de CRM desenvolvido com Django REST Framework e React, containerizado com Docker.

![Python](https://img.shields.io/badge/Python-3.11-blue)
![Django](https://img.shields.io/badge/Django-5.1-green)
![React](https://img.shields.io/badge/React-18-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)
![Docker](https://img.shields.io/badge/Docker-Compose-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 📋 Sobre o Projeto

Sistema de CRM (Customer Relationship Management) moderno e completo para gerenciamento de clientes, com funcionalidades de:

- ✅ Cadastro e gestão de clientes
- ✅ Registro de interações (ligações, emails, reuniões)
- ✅ Importação em massa via Excel
- ✅ Dashboard com métricas
- ✅ Sistema de autenticação robusto
- ✅ Interface responsiva e intuitiva

## 🛠️ Tecnologias Utilizadas

### Backend
- **Django 5.1** - Framework web Python
- **Django REST Framework 3.15** - API REST
- **PostgreSQL 16** - Banco de dados relacional
- **Gunicorn** - Servidor WSGI para produção
- **Pandas & Openpyxl** - Processamento de planilhas Excel

### Frontend
- **React 18** - Biblioteca JavaScript para UI
- **Material-UI (MUI)** - Componentes visuais
- **React Router v6** - Navegação SPA
- **Axios** - Cliente HTTP
- **Vite** - Build tool moderna

### DevOps
- **Docker & Docker Compose** - Containerização
- **Nginx** - Servidor web e proxy reverso
- **PostgreSQL Alpine** - Banco de dados otimizado

## 📦 Estrutura do Projeto

crm-project/
├── backend/ # API Django REST Framework
│ ├── api/ # App principal
│ │ ├── models.py # Modelos (Cliente, Acao)
│ │ ├── serializers.py # Serializers DRF
│ │ ├── views.py # ViewSets e endpoints
│ │ └── urls.py # Rotas da API
│ ├── core/ # Configurações Django
│ ├── Dockerfile # Container do backend
│ ├── requirements.txt # Dependências Python
│ └── entrypoint.sh # Script de inicialização
├── frontend/ # Aplicação React
│ ├── src/
│ │ ├── components/ # Componentes reutilizáveis
│ │ ├── contexts/ # Context API (Auth)
│ │ ├── pages/ # Páginas da aplicação
│ │ ├── services/ # Configuração da API
│ │ └── App.jsx # Componente raiz
│ ├── Dockerfile # Multi-stage build
│ ├── nginx.conf # Configuração Nginx
│ └── package.json # Dependências Node
└── docker-compose.yml # Orquestração dos containers

text

## 🚀 Como Executar

### Pré-requisitos

- Docker Desktop instalado
- Git instalado
- 4GB RAM disponível

### Instalação

1. **Clone o repositório:**
git clone https://github.com/seu-usuario/crm-system.git
cd crm-system

text

2. **Inicie os containers:**
docker-compose up -d --build

text

3. **Aguarde a inicialização** (2-3 minutos na primeira vez)

4. **Acesse a aplicação:**
   - Frontend: http://localhost
   - API: http://localhost:8000/api/
   - Admin Django: http://localhost:8000/admin/

### Credenciais Padrão

- **Usuário:** admin
- **Senha:** admin123

## 📱 Funcionalidades

### Gestão de Clientes
- Cadastro manual de clientes
- Edição de informações
- Visualização de detalhes completos
- Busca e filtros avançados
- Exclusão de registros

### Importação de Dados
- Upload de planilhas Excel (.xlsx)
- Criação em massa de clientes
- Atualização de registros existentes
- Relatório de erros e sucessos

### Histórico de Interações
- Registro de ligações
- Acompanhamento de emails
- Agendamento de reuniões
- Histórico completo por cliente
- Atribuição de responsáveis

### Autenticação
- Login seguro com tokens
- Registro de novos usuários
- Proteção de rotas
- Logout

## 📊 Endpoints da API

### Autenticação
- `POST /api/auth/login/` - Login
- `POST /api/auth/register/` - Registro
- `POST /api/auth/logout/` - Logout

### Clientes
- `GET /api/clientes/` - Listar clientes
- `POST /api/clientes/` - Criar cliente
- `GET /api/clientes/{id}/` - Detalhes do cliente
- `PUT /api/clientes/{id}/` - Atualizar cliente
- `DELETE /api/clientes/{id}/` - Excluir cliente
- `POST /api/clientes/upload_planilha/` - Importar Excel

### Ações
- `GET /api/acoes/` - Listar ações
- `POST /api/acoes/` - Criar ação
- `GET /api/acoes/{id}/` - Detalhes da ação
- `PUT /api/acoes/{id}/` - Atualizar ação
- `DELETE /api/acoes/{id}/` - Excluir ação

## 🗂️ Exemplo de Planilha Excel

Para importar clientes em massa, crie uma planilha com estas colunas:

| nome | email | telefone | empresa | cidade | estado | status | origem |
|------|-------|----------|---------|--------|--------|--------|--------|
| João Silva | joao@empresa.com | (11) 99999-9999 | Tech Corp | São Paulo | SP | lead | Website |
| Maria Santos | maria@corp.com | (21) 88888-8888 | Digital LTDA | Rio de Janeiro | RJ | cliente | Indicação |

**Campos disponíveis:**
- `nome` (obrigatório)
- `email`, `telefone`, `empresa`
- `endereco`, `cidade`, `estado`, `cep`
- `status` (lead, prospecto, cliente, inativo)
- `origem`, `valor_potencial`, `observacoes`

## 🔧 Comandos Úteis

Ver logs em tempo real
docker-compose logs -f

Ver logs apenas do backend
docker-compose logs -f backend

Parar os containers
docker-compose down

Parar e remover volumes (limpa banco de dados)
docker-compose down -v

Reconstruir apenas o frontend
docker-compose up -d --build frontend

Acessar shell do Django
docker-compose exec backend python manage.py shell

Criar superusuário
docker-compose exec backend python manage.py createsuperuser

Fazer migrations
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate

Backup do banco de dados
docker-compose exec db pg_dump -U crm_user crm_db > backup.sql

Restaurar backup
docker-compose exec -T db psql -U crm_user crm_db < backup.sql

text

## 🔒 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

PostgreSQL
POSTGRES_DB=crm_db
POSTGRES_USER=crm_user
POSTGRES_PASSWORD=seu_password_seguro

Django
DEBUG=False
DJANGO_SECRET_KEY=sua_chave_secreta_aqui
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1,seudominio.com
DJANGO_SUPERUSER_USERNAME=admin
DJANGO_SUPERUSER_EMAIL=admin@example.com
DJANGO_SUPERUSER_PASSWORD=senha_admin

Frontend
VITE_API_URL=http://localhost:8000/api

text

## 🚧 Roadmap

- [ ] Dashboard com gráficos e métricas
- [ ] Exportação de dados para Excel/PDF
- [ ] Sistema de notificações
- [ ] Agenda/calendário de atividades
- [ ] Funil de vendas visual
- [ ] Relatórios customizados
- [ ] API GraphQL
- [ ] Testes automatizados
- [ ] CI/CD com GitHub Actions
- [ ] Deploy automatizado

## 🐛 Troubleshooting

### Frontend não carrega
docker-compose restart frontend

text

### Erro de CORS
Verifique se `CORS_ALLOWED_ORIGINS` no `settings.py` inclui `http://localhost`

### Banco de dados não conecta
docker-compose down
docker-compose up -d db

Aguardar 10 segundos
docker-compose up -d backend

text

### Limpar tudo e recomeçar
docker-compose down -v
docker system prune -a
docker-compose up -d --build

text

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por [Seu Nome]

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Contato

- Email: seu.email@exemplo.com
- LinkedIn: [Seu LinkedIn](https://linkedin.com/in/seu-perfil)
- GitHub: [@seu-usuario](https://github.com/seu-usuario)

---

⭐️ Se este projeto foi útil, considere dar uma estrela!
Passo 2: Criar .gitignore
Na raiz do projeto, crie o arquivo .gitignore:

text
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
venv/
.venv
ENV/
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg
MANIFEST
pip-log.txt
pip-delete-this-directory.txt
.tox/
.coverage
.coverage.*
.cache
.pytest_cache/
nosetests.xml
coverage.xml
*.cover
*.log
.git
.mypy_cache
.dmypy.json
dmypy.json

# Django
*.log
local_settings.py
db.sqlite3
db.sqlite3-journal
/media
/staticfiles

# Environments
.env
.env.local
.env.*.local
.venv
env/
venv/
ENV/
env.bak/
venv.bak/

# IDEs
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store

# Node
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*
dist/
dist-ssr/
*.local

# Docker
.dockerignore

# OS
Thumbs.db
.DS_Store