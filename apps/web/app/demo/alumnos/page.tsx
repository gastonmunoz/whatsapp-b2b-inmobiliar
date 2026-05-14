import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Clientes() {
  let data: any = { students: [] };
  try { data = await api('/admin-api/students'); } catch {}
  const students = data.students || [];

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2">Leads calificados</h1>
      <p className="text-brand-400 mb-6 text-sm">Leads que ya pasaron por el bot con presupuesto, garantia, fecha de mudanza y zona definidos. Solo te llegan los listos para visita.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {students.map((s: any) => {
          const pct = (s.clasesTotales + s.clasesTomadas) ? Math.round((s.clasesTomadas / Math.max(s.clasesTomadas + 2, 10)) * 100) : 0;
          return (
            <div key={s.id} className="bg-brand-800 rounded-2xl border border-brand-600 p-5 hover:border-accent-600 transition">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-lg font-black text-white">{s.nombre}</div>
                  <div className="text-xs text-brand-400 mt-0.5">{s.phone}</div>
                </div>
                <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase ${s.vehiculo === 'lead-hot' ? 'bg-accent-600 text-white' : s.vehiculo === 'lead-warm' ? 'bg-brand-600 text-brand-100' : 'bg-brand-700 text-brand-200'}`}>
                  {s.vehiculo === 'lead-hot' ? 'HOT' : s.vehiculo === 'lead-warm' ? 'WARM' : 'NEW'}
                </span>
              </div>
              <div className="text-sm text-brand-200 mb-2">{s.paqueteNombre}</div>
              <div className="flex justify-between text-xs text-brand-400 mb-1">
                <span>{s.clasesTomadas} consulta{s.clasesTomadas !== 1 ? 's' : ''} · {s.clasesTotales} visita{s.clasesTotales !== 1 ? 's' : ''} realizada{s.clasesTotales !== 1 ? 's' : ''}</span>
                <span className="font-mono">{pct}%</span>
              </div>
              <div className="h-2 bg-brand-700 rounded-full overflow-hidden">
                <div className="h-full bg-accent-600" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-brand-900 rounded-lg p-2 border border-brand-700">
                  <div className="text-brand-400 uppercase text-[10px] font-bold">Proxima visita</div>
                  <div className="text-brand-100 mt-0.5">
                    {s.proximaFecha ? new Date(s.proximaFecha).toLocaleString('es-AR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                  </div>
                </div>
                <div className="bg-brand-900 rounded-lg p-2 border border-brand-700">
                  <div className="text-brand-400 uppercase text-[10px] font-bold">Follow-up programado</div>
                  <div className="text-brand-100 mt-0.5">
                    {s.examenAgendado ? new Date(s.examenAgendado).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }) : '—'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {!students.length && <div className="text-brand-400 text-sm">No hay leads calificados aun.</div>}
      </div>
    </div>
  );
}
