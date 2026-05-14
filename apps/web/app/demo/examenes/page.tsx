import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Fechas() {
  let data: any = { exams: [] };
  try { data = await api('/admin-api/exams'); } catch {}
  const exams = data.exams || [];

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2">Seguimientos programados</h1>
      <p className="text-brand-400 mb-6 text-sm">Follow-ups post-visita, fichas pendientes, aprobaciones de credito UVA. El bot retoma al cliente automaticamente y mantiene el lead caliente.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {exams.map((e: any) => {
          const dias = Math.ceil((new Date(e.fechaExamen).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
          return (
            <div key={e.id} className="bg-brand-800 rounded-2xl border border-brand-600 p-5">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-lg font-black text-white">{e.clientName}</div>
                  <div className="font-mono text-xs text-brand-400 mt-0.5">{e.clientPhone}</div>
                </div>
                <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase ${e.acompanamiento ? 'bg-accent-600 text-white' : 'bg-brand-700 text-brand-200'}`}>
                  {e.acompanamiento ? 'auto' : 'manual'}
                </span>
              </div>
              <div className="bg-brand-900 p-3 rounded-lg border border-brand-700">
                <div className="text-[10px] uppercase tracking-wide text-brand-400 font-bold">Fecha</div>
                <div className="text-white font-black mt-1">
                  {new Date(e.fechaExamen).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </div>
                <div className="text-brand-300 text-sm">
                  Disparo automatico segun trigger
                </div>
                <div className={`mt-2 text-xs ${dias <= 3 ? 'text-accent-400' : 'text-brand-400'} font-bold`}>
                  {dias <= 0 ? 'Hoy / ya paso' : `En ${dias} dia${dias === 1 ? '' : 's'}`}
                </div>
              </div>
            </div>
          );
        })}
        {!exams.length && <div className="text-brand-400 text-sm">Sin seguimientos proximos.</div>}
      </div>
    </div>
  );
}
