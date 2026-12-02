import { useEffect, useState } from 'react';
import { getHealth, type HealthResponse } from '../lib/api';

type BackendState = 'checking' | 'online' | 'offline';

export default function Home() {
  const [state, setState] = useState<BackendState>('checking');
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getHealth(controller.signal)
      .then((result) => {
        setHealth(result);
        setState('online');
      })
      .catch(() => {
        if (!controller.signal.aborted) setState('offline');
      });

    return () => controller.abort();
  }, []);

  const message = state === 'checking'
    ? 'Vérification de la connexion au backend…'
    : state === 'online'
      ? `Backend disponible — ${health?.app} ${health?.version} (${health?.environment})`
      : 'Backend indisponible. Vérifiez son démarrage et la configuration CORS.';

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16 text-slate-900">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">BI SaaS · Phase 1</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Fondation applicative</h1>
      <p className="mt-4 max-w-xl text-lg text-slate-600">
        Le frontend React et l’API FastAPI sont séparés et configurables par variables d’environnement.
      </p>
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" aria-live="polite">
        <h2 className="font-semibold">État du backend</h2>
        <p className="mt-2 text-slate-600">{message}</p>
      </section>
    </main>
  );
}
