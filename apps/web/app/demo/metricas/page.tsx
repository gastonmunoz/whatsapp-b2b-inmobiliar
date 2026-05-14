import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Metricas() {
  let metrics: any = { kpis: {}, top_intents: [], top_packages: [] };
  try { metrics = await api('/admin-api/metrics'); } catch {}
  const k = metrics.kpis || {};
  const intents = metrics.top_intents || [];
  const packages = metrics.top_packages || [];
  const maxIntent = Math.max(...intents.map((x: any) => x[1]), 1);
  const maxPkg = Math.max(...packages.map((x: any) => x[1]), 1);
  const days = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Hoy'];
  const series = [22, 31, 28, 45, 62, 19, k.conversations_total || 5];
  const maxSeries = Math.max(...series);

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-6">Metricas</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-brand-800 p-6 rounded-2xl border border-brand-600">
          <h2 className="font-black text-white mb-4 uppercase text-sm tracking-wide">Consultas · ultimos 7 dias</h2>
          <div className="flex items-end gap-3 h-40">
            {series.map((s, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                <div className="w-full bg-accent-600 rounded-t-md transition-all" style={{ height: `${(s / maxSeries) * 100}%` }} />
                <div className="text-xs text-brand-400 mt-1">{days[i]}</div>
                <div className="text-[10px] text-brand-500">{s}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-brand-800 p-6 rounded-2xl border border-brand-600">
          <h2 className="font-black text-white mb-4 uppercase text-sm tracking-wide">Top propiedades consultadas</h2>
          <div className="space-y-3">
            {packages.map(([paquete, count]: any) => (
              <div key={paquete}>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-200 font-medium">{paquete}</span>
                  <span className="font-mono text-brand-400">{count}</span>
                </div>
                <div className="h-2 bg-brand-700 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-accent-600" style={{ width: `${(count / maxPkg) * 100}%` }} />
                </div>
              </div>
            ))}
            {!packages.length && <div className="text-sm text-brand-400">Sin datos.</div>}
          </div>
        </div>

        <div className="bg-brand-800 p-6 rounded-2xl border border-brand-600">
          <h2 className="font-black text-white mb-4 uppercase text-sm tracking-wide">Distribucion de intents</h2>
          <div className="space-y-3">
            {intents.map(([intent, count]: any) => (
              <div key={intent}>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-200 font-medium">{intent}</span>
                  <span className="font-mono text-brand-400">{count}</span>
                </div>
                <div className="h-2 bg-brand-700 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-accent-600" style={{ width: `${(count / maxIntent) * 100}%` }} />
                </div>
              </div>
            ))}
            {!intents.length && <div className="text-sm text-brand-400">Sin datos.</div>}
          </div>
        </div>

        <div className="bg-brand-800 p-6 rounded-2xl border border-brand-600">
          <h2 className="font-black text-white mb-4 uppercase text-sm tracking-wide">Performance del bot</h2>
          <div className="grid grid-cols-2 gap-4">
            <Stat k="Resolucion sin humano" v={`${k.resolution_rate_pct ?? 0}%`} />
            <Stat k="Latencia promedio" v={`${k.avg_latency_ms ?? 0}ms`} />
            <Stat k="Escalaciones" v={k.escalations ?? 0} />
            <Stat k="Senas visita cobradas" v={`ARS ${Math.round(k.senas_cobradas ?? 0).toLocaleString('es-AR')}`} />
          </div>
        </div>

        <div className="bg-brand-900 p-6 rounded-2xl text-accent-400 border border-brand-700 md:col-span-2">
          <h2 className="font-black mb-2 uppercase text-sm tracking-wide">Que mejoraria con DB real</h2>
          <ul className="text-sm text-brand-300 space-y-1 list-disc list-inside">
            <li>Persistencia historica de leads y operaciones cerradas</li>
            <li>Multi-tenant (varias inmobiliarias en el mismo deploy)</li>
            <li>Integracion Google Calendar por agente con disponibilidad real</li>
            <li>Sincronizacion bidireccional con Tokko / Octopus / HubSpot CRM</li>
            <li>Recordatorios automaticos 24hs antes de visita + feedback post-visita</li>
            <li>Vision real para validar DNI / recibos de sueldo / comprobantes de garantia</li>
            <li>Scraping automatico de codigos ZonaProp / Argenprop / Properati</li>
            <li>Cobros embebidos por seña de visita o reserva via MercadoPago</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: any }) {
  return (
    <div className="p-3 bg-brand-900 rounded-lg border border-brand-700">
      <div className="text-[11px] uppercase tracking-wide text-brand-400 font-bold">{k}</div>
      <div className="text-xl font-black text-white mt-1">{v}</div>
    </div>
  );
}
