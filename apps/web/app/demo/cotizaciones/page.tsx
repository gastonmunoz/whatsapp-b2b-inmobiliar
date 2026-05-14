import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

const ESTADO_STYLES: Record<string, string> = {
  pendiente: 'bg-brand-700 text-brand-200',
  reservada: 'bg-accent-600 text-white',
  pagada: 'bg-green-600 text-white',
  perdida: 'bg-danger-500 text-white',
};

export default async function Pedidos() {
  let data: any = { quotes: [] };
  try { data = await api('/admin-api/quotes'); } catch {}
  const quotes = data.quotes || [];

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-6">Leads / Consultas</h1>
      <div className="bg-brand-800 rounded-2xl border border-brand-600 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-brand-900 text-brand-300">
            <tr>
              <th className="text-left px-4 py-3 uppercase text-xs">Cliente</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Propiedad consultada</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Operacion</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Precio</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Estado</th>
              <th className="text-left px-4 py-3 uppercase text-xs">Fecha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-700">
            {quotes.map((q: any) => (
              <tr key={q.id} className="hover:bg-brand-700">
                <td className="px-4 py-3 font-mono text-xs text-brand-300">{q.clientPhone}</td>
                <td className="px-4 py-3 text-white font-semibold">{q.paqueteNombre}</td>
                <td className="px-4 py-3 text-brand-300">{q.vehiculo}</td>
                <td className="px-4 py-3 text-white font-black">{q.precio.toLocaleString('es-AR')}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${ESTADO_STYLES[q.estado] ?? 'bg-brand-700 text-brand-300'}`}>
                    {q.estado.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 text-brand-400 text-xs">
                  {new Date(q.createdAt).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </td>
              </tr>
            ))}
            {!quotes.length && (
              <tr><td colSpan={6} className="px-4 py-8 text-brand-400 text-center">Sin leads aun. Usa el bot para generar uno.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-brand-500 mt-3">Sena opcional de visita ARS 5.000 via MercadoPago (se descuenta al reservar). En V2 webhook MP confirma pago automatico.</p>
    </div>
  );
}
