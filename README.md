# BI SaaS

Fondation du projet BI SaaS multi-entreprises. La Phase 1 met en place une structure séparant le frontend React/TypeScript et l'API FastAPI, avec une vérification de santé et les bases de test. Aucune fonctionnalité métier de phase ultérieure n'est incluse.

## Structure

```text
.
├── backend/                 # API Python / FastAPI
│   ├── app/                 # Configuration, schémas, routes et application
│   ├── requirements.txt
│   └── tests/
├── docs/                    # Architecture et phases
├── frontend/                # React, TypeScript, Vite et Tailwind CSS
├── index.html               # Site statique existant, conservé
├── script.js                # Site statique existant, conservé
└── styles.css               # Site statique existant, conservé
```

Les fichiers historiques et l'archive `bi-saas-starter-v1.zip` sont conservés. Aucun fichier existant n'a été supprimé.

## Prérequis

- Node.js 20.19+ ou 22.12+ et npm
- Python 3.11+

## Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Vite sert l'application sur `http://localhost:5173`. Configurez `VITE_API_URL` pour pointer vers la base de l'API (par défaut `http://localhost:8000`). Le frontend vérifie `GET /health`.

Vérifications frontend :

```bash
npm run typecheck
npm run build
```

## Backend

```bash
cd backend
python -m venv .venv
# Linux/macOS : source .venv/bin/activate
# Windows : .venv\\Scripts\\activate
python -m pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --app-dir .
```

Configurez `CORS_ORIGINS` avec une liste d'origines séparées par des virgules. Le point de santé `GET /health` renvoie le statut, le nom de l'application, sa version et l'environnement. Il ne vérifie pas de base de données ou de fournisseur d'identité.

Vérification backend (depuis `backend/`) :

```bash
pytest
```

## Cible de déploiement indicative

Render, plan gratuit, région de Francfort. Le service n'a pas été créé ni déployé. Commande de démarrage prévue :

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Définissez `CORS_ORIGINS` et `ENVIRONMENT` dans la configuration du service au moment du déploiement. N'ajoutez aucune clé ni aucun secret au dépôt.

## Phases suivantes

La portée de chaque phase et la règle de validation avant de poursuivre sont décrites dans [`docs/PHASES.md`](docs/PHASES.md). La Phase 2 ne commence qu'après accord explicite.
