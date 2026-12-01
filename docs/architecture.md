# Architecture — Phase 1

## État constaté avant modification

Le dépôt officiel désigné, `nsimba-png/bi-saas` (branche `main`), contenait un site statique de présentation pour « MJ Painting & Renovation » : `index.html`, `styles.css`, `script.js`, un `README.md` décrivant ce site et l'archive `bi-saas-starter-v1.zip`. Il n'y avait ni application React/Vite, ni code Python/FastAPI, ni tests, ni schéma de base de données, ni configuration de déploiement. Le script de formulaire appelait `event.preventEvent?.()` (méthode inexistante, sans effet utile) avant `preventDefault()`; ce code appartient à l'ancien site et reste inchangé.

Le dépôt privé `nsimba-png/-bi-saas-v2` mentionné dans le contexte est distinct du dépôt officiel explicitement donné dans la demande. Il ne contient qu'un README minimal. Il n'a pas été modifié.

L'archive ZIP est toujours présente, mais l'interface d'inspection utilisée dans cette phase ne permet pas d'en examiner les entrées. L'audit porte donc sur tous les fichiers individuellement exposés par l'arbre Git, pas sur le contenu interne de cette archive.

## Structure mise en place

- `frontend/`: application React et TypeScript, outillage Vite, Tailwind CSS et dépendance Plotly.
- `backend/`: paquet Python, application FastAPI, configuration par variables d'environnement et tests de route de santé.
- `docs/`: documentation des décisions et des phases.
- Racine: README du projet et règles `.gitignore`.

Les fichiers statiques de la page existante et le ZIP sont préservés; aucun n'a été supprimé ou déplacé. Le frontend BI est un point de départ indépendant, il ne remplace pas encore le site à la racine.

## Principes retenus

- Frontend et backend indépendants, pour permettre des builds et déploiements séparés.
- Configuration locale par variables d'environnement, avec fichiers `.env.example` sans secrets.
- API sous `/api/v1`; la route de santé est un contrôle de disponibilité minimal, pas un contrôle de dépendances.
- Les frontières métier futures devront être explicites: toutes les ressources appartenant à une entreprise auront un `business_id`; l'autorisation sera validée côté serveur et renforcée par RLS dans les phases dédiées.
- Aucun service cloud, projet Supabase ou ressource Render n'a été créé; aucune dépense ni modification de facturation n'a été déclenchée.

## Cible indicative

```text
frontend/  React + TypeScript + Vite + Tailwind + Plotly
backend/   FastAPI + Pydantic + Pandas + NumPy + OpenPyXL
Supabase  PostgreSQL + Auth + RLS (phase 2 et suivantes)
Render    hébergement (phase de déploiement, après autorisation/configuration)
```

Les dépendances analytiques et l'intégration Supabase sont délibérément différées: elles n'apportent rien à la fondation testable de Phase 1 et seront ajoutées au moment de leur mise en œuvre.

## Vérification

Les commandes prévues sont `npm run typecheck`, `npm run build` depuis `frontend/` et `pytest` depuis `backend/`. L'environnement d'exécution de cette modification ne fournit pas de terminal ni de runner: ces commandes n'ont pas été exécutées ici. Aucun résultat de build ou de test ne peut donc être affirmé.

## Hors périmètre et risques connus

Il n'y a pas encore d'authentification, de persistance, d'isolation des entreprises, de permissions, d'import de fichiers, d'analytique, de rapports ou de déploiement configuré. L'écran frontend est un squelette de navigation et d'état, pas une fonctionnalité métier. L'ancien site racine demeure la page servie par un hébergement statique à la racine; un choix de routage/déploiement sera nécessaire avant de le remplacer ou de le rediriger vers `frontend/`.
