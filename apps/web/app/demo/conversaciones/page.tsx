import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Conversaciones() {
  let convos: any = { conversations: [] };
  try { convos = await api('/admin-api/conversations'); } catch {}
  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-6">Conversaciones</h1>
      <div className="space-y-4">
        {(convos.conversations || []).map((c: any) => (
          <div key={c.phone} className="bg-brand-800 rounded-2xl border border-brand-600 p-5">
            <div className="flex justify-between mb-3">
              <div>
                <div className="font-mono text-xs text-brand-400">{c.phone}</div>
                <div className="font-bold text-white">{c.clientName ?? '—'}</div>
                <div className="text-xs text-brand-400">intent: <span className="font-mono text-brand-200">{c.lastIntent}</span></div>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-bold h-fit ${c.status === 'escalated' ? 'bg-danger-500 text-white' : c.status === 'active' ? 'bg-accent-600 text-white' : 'bg-brand-700 text-brand-300'}`}>{c.status}</span>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto bg-brand-900 p-3 rounded-lg border border-brand-700">
              {(c.messages || []).map((m: any, i: number) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`px-3 py-2 rounded-2xl text-sm max-w-[75%] ${m.role === 'user' ? 'bg-accent-600 text-white rounded-br-sm font-medium' : 'bg-brand-700 text-brand-100 border border-brand-600 rounded-bl-sm'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {!convos.conversations?.length && <div className="text-brand-400">Sin conversaciones aun. Proba el bot con el widget.</div>}
      </div>
    </div>
  );
}
