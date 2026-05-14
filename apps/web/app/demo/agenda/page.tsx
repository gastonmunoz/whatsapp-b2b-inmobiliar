import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Entregas() {
  let data: any = { lessons: [] };
  try { data = await api('/admin-api/lessons'); } catch {}
  const lessons = data.lessons || [];

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-6">Visitas agendadas</h1>
      <div className="bg-brand-800 rounded-2xl border border-brand-600 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-brand-900 text-brand-300">
            <tr>
              <th className="text-left px-4 py-3 uppercase text-xs">Cliente</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Agente</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Fecha y hora</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Propiedad</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Zona</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Duracion</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-700">
            {lessons.map((l: any) => (
              <tr key={l.id} className="hover:bg-brand-700">
                <td className="px-4 py-3">
                  <div className="text-white font-semibold">{l.clientName ?? '—'}</div>
                  <div className="font-mono text-xs text-brand-400">{l.clientPhone}</div>
                </td>
                <td className="px-4 py-3 text-brand-200">{l.instructor}</td>
                <td className="px-4 py-3 text-brand-200">
                  {new Date(l.fecha).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' })}
                  <div className="text-xs text-brand-400">
                    {new Date(l.fecha).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </td>
                <td className="px-4 py-3 text-brand-200">{l.vehiculo}</td>
                <td className="px-4 py-3 text-brand-200">{l.zonaRecoge}</td>
                <td className="px-4 py-3 text-white font-black">{l.duracionMin} min</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${l.estado === 'confirmada' ? 'bg-accent-600 text-white' : l.estado === 'completada' ? 'bg-green-600 text-white' : 'bg-danger-500 text-white'}`}>
                    {l.estado.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
            {!lessons.length && (
              <tr><td colSpan={7} className="px-4 py-8 text-brand-400 text-center">Sin visitas proximas confirmadas.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-brand-500 mt-3">Se muestran visitas confirmadas. En V2 sincroniza con Google Calendar de cada agente y manda recordatorio 24hs antes.</p>
    </div>
  );
}
