# Architecture — Phase 1

## Périmètre

Cette phase pose uniquement la structure du projet : frontend React/TypeScript/Vite/Tailwind, backend FastAPI, configuration par environnement, route de santé et documentation. Elle ne contient ni authentification, ni persistance, ni traitement métier.

## Organisation

- `frontend/src/pages/` contient les écrans; `frontend/src/lib/api.ts` centralise les appels HTTP.
- `backend/app/api/` regroupe le routeur et les routes; `backend/app/schemas/` contient les contrats de réponse; `backend/app/core/config.py` charge la configuration.
- `GET /health` renvoie `status`, `app`, `version` et `environment`. Il indique seulement que le processus API répond.
- `CORS_ORIGINS` est une liste d'origines séparées par des virgules. `VITE_API_URL` est la base de l'API consommée par le frontend.
- Les exemples d'environnement ne contiennent aucun secret. `.gitignore` exclut les environnements `.env`, les dépendances frontend, les fichiers Python générés et `dist`.

## Déploiement cible

Cible prévue : Render, plan gratuit, région de Francfort. Ce dépôt ne crée pas ni ne configure de ressource Render. Commande backend prévue :

```sh
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Le frontend et le backend sont conçus pour être configurés séparément. L'origine frontend devra être renseignée dans `CORS_ORIGINS` lors d'une configuration ultérieure.

## Compatibilité et préservation

Les anciens fichiers à la racine, le code de présentation préexistant, les fichiers de configuration historiques et `bi-saas-starter-v1.zip` sont laissés en place. Les nouveaux fichiers de Phase 1 ne suppriment ni ne déplacent ces éléments. Le document historique `docs/architecture.md` est également conservé.

## Vérification

Le test de santé est défini dans `backend/tests/test_health.py`. Les commandes de vérification sont `pytest` depuis `backend/`, puis `npm run typecheck` et `npm run build` depuis `frontend/`. Ces commandes doivent être exécutées dans un environnement disposant des dépendances correspondantes; aucune exécution n'est revendiquée dans ce changement.
