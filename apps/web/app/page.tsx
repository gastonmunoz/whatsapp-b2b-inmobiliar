import Link from 'next/link';

export const dynamic = 'force-dynamic';

const tiers = [
  { name: 'Starter', priceArs: '45.000', features: ['1 numero WhatsApp', '300 conversaciones/mes', 'Stock y precios', 'Calificacion de leads', 'Panel admin basico'] },
  { name: 'Pro', priceArs: '85.000', highlight: true, features: ['1 numero WhatsApp', '1.500 conversaciones/mes', 'Hasta 3 agentes', 'Integracion Google Calendar', 'Recordatorios de visita automaticos', 'Follow-up post-visita'] },
  { name: 'Premium', priceArs: '180.000', features: ['Conversaciones ilimitadas', 'Multi-sucursal', 'Integracion Tokko / HubSpot', 'Branding personalizado', 'Reportes ejecutivos', 'Soporte prioritario'] },
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-brand-900">
      <header className="border-b border-brand-700 bg-brand-900">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-accent-600 flex items-center justify-center text-white font-black text-xl">I</div>
            <span className="font-black text-xl text-white tracking-wide">InmobiliAR</span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#como-funciona" className="text-brand-300 hover:text-accent-400">Como funciona</a>
            <a href="#precios" className="text-brand-300 hover:text-accent-400">Precios</a>
            <Link href="/demo" className="px-4 py-2 rounded-lg bg-accent-600 text-white font-bold hover:bg-accent-500 transition">Ver demo en vivo</Link>
          </nav>
        </div>
      </header>

      <section className="bg-brand-900 text-brand-50">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-accent-600 text-white text-xs font-bold mb-4 uppercase tracking-wider">B2B SaaS · Inmobiliarias AMBA</span>
            <h1 className="text-5xl font-black leading-tight text-white">
              El bot que califica leads y agenda visitas <span className="text-accent-400">mientras vos negocias la operacion.</span>
            </h1>
            <p className="mt-5 text-lg text-brand-300">
              ZonaProp te tira 90 WhatsApps por anuncio. El 70% pregunta lo mismo: precio, expensas, garantia. InmobiliAR responde en 10 segundos, pregunta lo que importa, agenda la visita con el agente que cubre la zona y te deja en el panel solo los leads que valen la pena.
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
              <Link href="/demo" className="px-5 py-3 rounded-lg bg-accent-600 text-white font-bold hover:bg-accent-500 transition shadow-lg">
                Ver demo del panel
              </Link>
              <a href="#precios" className="px-5 py-3 rounded-lg border-2 border-accent-600 text-accent-400 hover:bg-accent-600 hover:text-white font-semibold transition">Ver precios</a>
            </div>
            <div className="mt-6 text-sm text-brand-400">
              ✓ 30 dias gratis  ·  ✓ Setup en 1 hora con tu stock  ·  ✓ Sin permanencia
            </div>
          </div>
          <div className="bg-brand-800 text-brand-50 rounded-2xl shadow-2xl p-6 border border-brand-600">
            <div className="text-xs uppercase tracking-wider text-brand-400 font-bold mb-2">Conversacion real</div>
            <div className="space-y-3 text-sm">
              <Bubble side="user">hola, vi el aviso del 3 amb en Olleros 2400, ¿esta disponible?</Bubble>
              <Bubble side="bot">¡Hola! Soy el asistente de Inmobiliaria Caballito Norte 🏠
Si, sigue disponible.
📍 Olleros 2400 · 3 amb 78m² + balcon
💵 ARS 750.000 + ARS 180.000 expensas
🐶 Acepta mascotas chicas
📋 Garantia propietaria CABA o seguro caucion
¿Queres agendar visita?</Bubble>
              <Bubble side="user">si, ¿que garantia aceptan? mi tio tiene depto en La Plata</Bubble>
              <Bubble side="bot">Para CABA pedimos propietaria de CABA/GBA (no provincia interior). Alternativas: seguro caucion Galicia/Sancor (48hs) o recibo sueldo 3x. ¿Cual te queda?</Bubble>
              <Bubble side="user">seguro caucion. quiero verlo mañana a la tarde</Bubble>
              <Bubble side="bot">Listo. Mañana tengo: 16:00 con Lucas, 17:30 con Lucas, 18:30 con Carolina. ¿Cual? Decime nombre y telefono.</Bubble>
            </div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="py-20 bg-brand-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-white text-center">Lo que el bot resuelve solo</h2>
          <p className="text-center text-brand-300 mt-3 max-w-2xl mx-auto">El 80% del WhatsApp inmobiliario que hoy hace tu recepcionista (o que se te pierde).</p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { t: 'Ficha de propiedad', d: '"¿Sigue disponible Olleros 2400?" → bot tira precio, expensas, requisitos, fecha disponibilidad. Sin que pares de mostrar otro depto.' },
              { t: 'Calificacion automatica', d: 'Bot pregunta presupuesto, garantia, fecha mudanza, integrantes, mascotas, trabajo. Solo te llegan al panel los leads que ya califican.' },
              { t: 'Agendamiento de visita', d: 'Ofrece 3 horarios concretos con el agente que cubre la zona. Recordatorio 24hs antes con direccion del agente. Tasa de show-up sube 40%.' },
              { t: 'Garantia y requisitos', d: 'Explica diferencia entre propietaria CABA, GBA y provincia. Sugiere seguro caucion o recibo sueldo 3x. Evita rebote por garantia rota.' },
              { t: 'Alternativas en stock', d: 'Si la propiedad no califica para el cliente, ofrece 3 alternativas del stock que sí calzan en presupuesto y zona. No pierde el lead.' },
              { t: 'Escalado inteligente', d: 'Consulta legal, queja, cliente exigente o intent desconocido → bot detecta y te avisa a vos. Lo simple lo resuelve solo.' },
            ].map(c => (
              <div key={c.t} className="p-6 rounded-2xl border border-brand-600 bg-brand-900 hover:border-accent-600 transition">
                <div className="text-white font-black mb-2 uppercase tracking-wide">{c.t}</div>
                <div className="text-sm text-brand-300 leading-relaxed">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="precios" className="py-20 bg-brand-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-black text-white text-center">Precios simples</h2>
          <p className="text-center text-brand-300 mt-3">Por mes, por inmobiliaria. Sin permanencia. Lo cancelas cuando quieras.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {tiers.map(t => (
              <div key={t.name} className={`p-7 rounded-2xl bg-brand-800 border ${t.highlight ? 'border-accent-600 ring-1 ring-accent-600 shadow-2xl' : 'border-brand-600'}`}>
                {t.highlight && <div className="text-xs font-black text-white bg-accent-600 inline-block px-2 py-1 rounded mb-2">MAS ELEGIDO</div>}
                <div className="text-2xl font-black text-white uppercase">{t.name}</div>
                <div className="mt-3 text-3xl font-black text-white">ARS {t.priceArs}<span className="text-sm font-normal text-brand-400">/mes</span></div>
                <ul className="mt-5 space-y-2 text-sm text-brand-200">
                  {t.features.map(f => <li key={f} className="flex gap-2"><span className="text-accent-400 font-black">✓</span>{f}</li>)}
                </ul>
                <Link href="/demo" className={`mt-6 block text-center px-4 py-2 rounded-lg font-bold transition ${t.highlight ? 'bg-accent-600 text-white hover:bg-accent-500' : 'border border-brand-500 text-brand-200 hover:bg-brand-700'}`}>
                  Ver demo
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-brand-400 text-sm mt-8">+ Setup: ARS 80.000 (cargamos stock, fotos, agentes, zonas). + 1% opcional sobre senas de visita.</p>
        </div>
      </section>

      <footer className="py-10 border-t border-brand-700 bg-brand-900 text-brand-400">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center text-sm">
          <div>InmobiliAR · Bot WhatsApp B2B para inmobiliarias AMBA</div>
          <Link href="/demo" className="font-bold text-accent-400 hover:underline">Ver panel demo</Link>
        </div>
      </footer>
    </main>
  );
}

function Bubble({ side, children }: { side: 'user' | 'bot'; children: React.ReactNode }) {
  if (side === 'user') {
    return (
      <div className="flex justify-end">
        <div className="bg-accent-600 text-white px-4 py-2 rounded-2xl rounded-br-sm max-w-[80%] font-medium whitespace-pre-line">{children}</div>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <div className="bg-brand-700 text-brand-100 px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%] border border-brand-600 whitespace-pre-line">{children}</div>
    </div>
  );
}
