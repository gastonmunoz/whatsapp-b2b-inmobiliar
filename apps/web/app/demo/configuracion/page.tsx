import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Catalogo() {
  let data: any = { tenant: null };
  try { data = await api('/admin-api/config'); } catch {}
  const t = data.tenant;
  if (!t) return <div className="text-brand-400">Sin datos de configuracion.</div>;

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-2">Stock y configuracion</h1>
      <p className="text-sm text-brand-400 mb-8">Solo lectura en MVP. En version vendible: editable, integrado con Tokko/Octopus y persistido en Supabase.</p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Section title="La inmobiliaria">
          <Field k="Nombre" v={t.nombre} />
          <Field k="Zona" v={t.zona} />
          <Field k="Direccion" v={t.direccion} />
          <Field k="Telefono" v={t.telefono} />
          <Field k="Horarios" v={t.horarios} />
          <Field k="Zonas que operamos" v={(t.zonasCubiertas || []).join(', ')} />
          <Field k="Servicios" v={t.costoEnvio} />
          <Field k="Formas de pago / reserva" v={t.formasDePago} />
          <Field k="Politica de senas y garantia" v={t.politicaSenya} />
        </Section>

        <Section title="Agentes">
          {(t.empleados || []).map((m: any) => (
            <div key={m.id} className="py-2 border-b border-brand-700 last:border-0">
              <div className="font-bold text-white">{m.nombre}</div>
              <div className="text-xs text-brand-400 mt-0.5">{m.rol}</div>
              {m.zonas && <div className="text-[11px] text-brand-500">Zonas: {(m.zonas || []).join(', ')}</div>}
            </div>
          ))}
        </Section>

        <Section title="Stock de propiedades">
          <table className="w-full text-sm">
            <tbody>
              {(t.productos || []).map((p: any) => (
                <tr key={p.id} className="border-b border-brand-700 last:border-0">
                  <td className="py-2 pr-3 text-brand-200">
                    <div className="font-semibold">{p.nombre}</div>
                    <div className="text-xs text-brand-400">{p.tipo} · {p.descripcion}</div>
                  </td>
                  <td className="py-2 text-white font-black text-right whitespace-nowrap">
                    {p.tipo === 'venta' ? 'USD' : 'ARS'} {p.precio.toLocaleString('es-AR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-brand-800 p-6 rounded-2xl border border-brand-600">
      <h2 className="font-black text-white mb-4 uppercase text-sm tracking-wide">{title}</h2>
      {children}
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="py-2 border-b border-brand-700 last:border-0">
      <div className="text-xs uppercase tracking-wide text-brand-400 font-bold">{k}</div>
      <div className="text-brand-100">{v}</div>
    </div>
  );
}
