import { useEffect, useState } from 'react';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000').replace(/\/$/, '');

type HealthState = 'checking' | 'online' | 'offline';

const sections = ['Vue générale', 'Entreprises', 'Imports', 'Rapports'];

export default function App() {
  const [health, setHealth] = useState<HealthState>('checking');

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);

    fetch(`${apiBaseUrl}/api/v1/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable');
        setHealth('online');
      })
      .catch(() => setHealth('offline'))
      .finally(() => window.clearTimeout(timeout));

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="BI SaaS, accueil">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>northstar<span className="brand-light"> / BI</span></span>
        </a>
        <p className="nav-caption">ESPACE DE TRAVAIL</p>
        <nav aria-label="Navigation principale">
          {sections.map((section, index) => (
            <a className={`nav-item${index === 0 ? ' active' : ''}`} href="#home" key={section}>
              <span className="nav-icon" aria-hidden="true">{['⌂', '▦', '↥', '▤'][index]}</span>
              {section}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className={`status-dot ${health}`} />
          <span>{health === 'checking' ? 'Connexion à l’API…' : health === 'online' ? 'API connectée' : 'API indisponible'}</span>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <span className="workspace-label">Espace de travail</span>
          <span className="user-placeholder" aria-label="Profil utilisateur">NS</span>
        </header>
        <section className="welcome" aria-labelledby="page-title">
          <p className="eyebrow">PLATEFORME D’INTELLIGENCE D’AFFAIRES</p>
          <h1 id="page-title">Vos décisions,<br /><span>plus éclairées.</span></h1>
          <p className="intro">La fondation de votre espace Business Intelligence est prête. Connectez une entreprise et vos données dans les prochaines phases.</p>
          <div className="phase-card">
            <span className="phase-index">01</span>
            <div>
              <strong>Phase 1 · Architecture</strong>
              <p>Structure applicative initialisée. Les données, comptes et tableaux de bord seront ajoutés par étapes.</p>
            </div>
            <span className="phase-badge">FONDATION</span>
          </div>
          <p className="disclaimer">Aucune donnée métier n’est encore stockée ou affichée.</p>
        </section>
        <footer className="page-footer">BI SaaS <span>·</span> Fondation technique — Phase 1</footer>
      </main>
    </div>
  );
}
