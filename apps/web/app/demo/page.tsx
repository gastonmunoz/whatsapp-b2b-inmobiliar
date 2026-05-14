import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Dashboard() {
  let metrics: any = { kpis: {}, top_intents: [], top_packages: [] };
  let convos: any = { conversations: [] };
  try {
    metrics = await api('/admin-api/metrics');
    convos = await api('/admin-api/conversations');
  } catch {}
  const k = metrics.kpis || {};

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-black text-white">Dashboard</h1>
        <p className="text-brand-400 mt-1 text-sm">Inmobiliaria Caballito Norte · {new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Kpi label="Leads hoy" value={k.quotes_today ?? 0} />
        <Kpi label="Visitas agendadas" value={k.lessons_booked ?? 0} accent />
        <Kpi label="Leads calificados" value={k.students_total ?? 0} accent />
        <Kpi label="Senas visita cobradas" value={`ARS ${Math.round(k.senas_cobradas ?? 0).toLocaleString('es-AR')}`} />
        <Kpi label="Conversaciones (total)" value={k.conversations_total ?? 0} />
        <Kpi label="Resuelto sin humano" value={`${k.resolution_rate_pct ?? 0}%`} />
        <Kpi label="Seguimientos proximos" value={k.upcoming_exams ?? 0} />
        <Kpi label="Latencia prom. (ms)" value={k.avg_latency_ms ?? 0} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Panel title="Ultimas conversaciones">
          <div className="divide-y divide-brand-700">
            {(convos.conversations || []).slice(0, 10).map((c: any) => (
              <div key={c.phone} className="py-3 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex-shrink-0 bg-gradient-to-br from-accent-700 to-brand-600" />
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-brand-400">{c.phone}</div>
                  <div className="text-sm text-white mt-0.5 font-semibold truncate">{c.clientName ?? '—'}</div>
                  <div className="text-xs text-brand-400">{c.lastIntent ?? 'general'}</div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
            {!convos.conversations?.length && <div className="py-6 text-sm text-brand-400">Sin conversaciones aun.</div>}
          </div>
        </Panel>

        <Panel title="Propiedades mas consultadas">
          <div className="space-y-3">
            {(metrics.top_packages || []).map(([paquete, count]: any) => {
              const max = Math.max(...(metrics.top_packages || []).map((x: any) => x[1]), 1);
              return (
                <div key={paquete}>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-200 font-medium">{paquete}</span>
                    <span className="text-brand-400 font-mono">{count}</span>
                  </div>
                  <div className="h-2 bg-brand-700 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-accent-600" style={{ width: `${(count / max) * 100}%` }} />
                  </div>
                </div>
              );
            })}
            {!metrics.top_packages?.length && <div className="text-sm text-brand-400">Sin datos.</div>}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Kpi({ label, value, accent, warn }: { label: string; value: any; accent?: boolean; warn?: boolean }) {
  return (
    <div className={`p-4 rounded-xl bg-brand-800 border ${accent ? 'border-accent-600' : warn ? 'border-danger-500' : 'border-brand-600'}`}>
      <div className="text-[11px] uppercase tracking-wider text-brand-400 font-bold">{label}</div>
      <div className={`text-2xl font-black mt-1 ${warn ? 'text-danger-500' : 'text-white'}`}>{value}</div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-brand-800 border border-brand-600">
      <h2 className="font-black text-white mb-4 uppercase tracking-wide text-sm">{title}</h2>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: 'bg-accent-600 text-white',
    closed: 'bg-brand-700 text-brand-300',
    escalated: 'bg-danger-500 text-white',
  };
  return <span className={`px-2 py-0.5 rounded text-[11px] font-bold flex-shrink-0 ${map[status] ?? 'bg-brand-700'}`}>{status}</span>;
}
