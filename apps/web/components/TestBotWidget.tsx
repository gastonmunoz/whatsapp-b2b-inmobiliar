'use client';
import { useState } from 'react';

type Msg = { role: 'user' | 'bot'; text: string };

const SUGGESTED = [
  'Hola, vi el aviso de Olleros 2400, sigue disponible?',
  'Quiero verlo manana a la tarde',
  'Que garantia aceptan? tengo seguro de caucion',
  'Sigue en pie mi visita?',
  'Busco 3 amb en Caballito con credito UVA',
];

export default function TestBotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);

  async function send(text?: string) {
    const userMsg = (text || input).trim();
    if (!userMsg || loading) return;
    setMsgs(m => [...m, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const r = await fetch('/api/test-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: '+5491150000000', message: userMsg }),
      });
      const j = await r.json();
      setMsgs(m => [...m, { role: 'bot', text: j.bot_response || '(sin respuesta)' }]);
    } catch {
      setMsgs(m => [...m, { role: 'bot', text: '(error de red)' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 px-5 py-3 rounded-full bg-accent-600 text-white font-bold shadow-2xl hover:bg-accent-500 z-50 flex items-center gap-2 border border-brand-600">
          Probar el bot
        </button>
      )}
      {open && (
        <div className="fixed bottom-6 right-6 w-96 h-[560px] bg-brand-800 rounded-2xl shadow-2xl border border-brand-600 flex flex-col z-50">
          <div className="p-4 bg-brand-900 text-white rounded-t-xl flex items-center justify-between border-b border-brand-700">
            <div>
              <div className="font-bold text-sm">Probar como cliente</div>
              <div className="text-[11px] text-brand-400">Inmobiliaria Caballito Norte · WhatsApp</div>
            </div>
            <button onClick={() => setOpen(false)} className="text-brand-400 hover:text-white text-lg leading-none">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-brand-900">
            {msgs.length === 0 && (
              <div className="space-y-2">
                <div className="text-xs text-brand-400 p-3 bg-brand-800 rounded-lg border border-brand-700">
                  Sugerencias:
                </div>
                {SUGGESTED.map(s => (
                  <button key={s} onClick={() => send(s)}
                    className="w-full text-left text-xs px-3 py-2 bg-brand-800 rounded-lg border border-brand-700 text-brand-200 hover:border-accent-600 hover:text-white transition">
                    {s}
                  </button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`px-3 py-2 rounded-2xl text-sm max-w-[85%] ${m.role === 'user' ? 'bg-accent-600 text-white rounded-br-sm font-medium' : 'bg-brand-700 text-brand-100 border border-brand-600 rounded-bl-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs text-brand-400 px-2">escribiendo...</div>}
          </div>
          <div className="p-3 border-t border-brand-700 flex gap-2 bg-brand-800 rounded-b-xl">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') send(); }}
              placeholder="Escribi un mensaje..."
              className="flex-1 px-3 py-2 rounded-lg border border-brand-600 text-sm bg-brand-900 text-white placeholder-brand-500 focus:outline-none focus:border-accent-600"
            />
            <button onClick={() => send()} disabled={loading} className="px-4 py-2 rounded-lg bg-accent-600 text-white text-sm font-bold hover:bg-accent-500 disabled:opacity-50">
              Enviar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
