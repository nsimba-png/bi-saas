# BI SaaS

Fondation du projet BI SaaS multi-entreprises. La Phase 1 met en place une structure séparant le frontend React/TypeScript et l'API FastAPI, avec des vérifications de santé et les bases de test. Aucune connexion Supabase ni donnée métier n'est encore intégrée.

## Structure

```text
.
├── backend/                 # API Python / FastAPI
│   ├── app/                 # Application et routes
│   └── tests/               # Tests de l'API
├── docs/                    # Décisions d'architecture et feuille de route
├── frontend/                # React, TypeScript, Vite, Tailwind, Plotly
├── index.html               # Ancien site statique conservé à ce stade
├── script.js                # Ancien site statique conservé à ce stade
└── styles.css               # Ancien site statique conservé à ce stade
```

L'archive `bi-saas-starter-v1.zip` est conservée. Son contenu n'a pas été extrait ni audité dans cette phase.

## Prérequis

- Node.js 20.19+ ou 22.12+ et npm
- Python 3.11+

## Lancer le frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Vite sert l'application sur `http://localhost:5173`. Le client utilise `VITE_API_BASE_URL` pour déterminer l'URL de l'API; en local, la valeur par défaut est `http://localhost:8000`.

Vérifications frontend :

```bash
npm run typecheck
npm run build
```

## Lancer l'API

```bash
cd backend
python -m venv .venv
# Linux/macOS : source .venv/bin/activate
# Windows : .venv\\Scripts\\activate
python -m pip install -e '.[dev]'
uvicorn app.main:app --reload --app-dir .
```

Vérifications backend :

```bash
pytest
```

La route de diagnostic est `GET /api/v1/health`. Elle ne vérifie pas encore de base de données ou de fournisseur d'identité.

## Phases suivantes

La structure et les limites de Phase 1 sont décrites dans [`docs/architecture.md`](docs/architecture.md). Ne configurez aucun service hébergé ou payant sans autorisation explicite.
