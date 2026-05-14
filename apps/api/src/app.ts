import express, { Request, Response, NextFunction } from 'express';
import { processMessage } from './bot/engine';
import { store } from './state/store';
import { DEMO_TENANT } from './tenant/demo-tenant';
import { verifyKapsoHmac } from './security/hmac';

export function createApp() {
  const app = express();

  app.use((req, res, next) => {
    const allowed = (process.env.ALLOWED_ORIGINS || '*').split(',');
    const origin = req.headers.origin;
    if (allowed.includes('*') || (origin && allowed.includes(origin))) {
      res.setHeader('Access-Control-Allow-Origin', origin || '*');
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-Kapso-Signature');
    if (req.method === 'OPTIONS') { res.status(204).end(); return; }
    next();
  });

  app.use('/api/webhook', express.raw({ type: '*/*' }));
  app.use(express.json({ limit: '1mb' }));

  app.get('/', (_req, res) => {
    const uptimeSec = Math.floor((Date.now() - new Date(store.startedAt).getTime()) / 1000);
    res.json({
      ok: true,
      product: 'InmobiliAR',
      slug: 'inmobiliar',
      vertical: 'Inmobiliarias AMBA',
      version: '0.1.0',
      uptime_seconds: uptimeSec,
      demo_business: DEMO_TENANT.nombre,
      active_conversations: Array.from(store.conversations.values()).filter(c => c.status === 'active').length,
      deployed_at: store.startedAt,
    });
  });

  app.post('/api/webhook', async (req: Request, res: Response) => {
    const raw = (req.body instanceof Buffer ? req.body.toString('utf8') : JSON.stringify(req.body));
    if (!verifyKapsoHmac(raw, req.headers['x-kapso-signature'] as string | undefined)) {
      res.status(401).json({ ok: false, error: 'invalid_signature' });
      return;
    }
    let payload: any;
    try { payload = JSON.parse(raw); } catch { res.status(400).json({ ok: false, error: 'invalid_json' }); return; }

    const messageId = payload?.id || payload?.message_id;
    if (messageId && store.processedMessageIds.has(messageId)) {
      res.json({ ok: true, deduped: true });
      return;
    }
    if (messageId) {
      store.processedMessageIds.add(messageId);
      if (store.processedMessageIds.size > 100) {
        const first = store.processedMessageIds.values().next().value;
        if (first) store.processedMessageIds.delete(first);
      }
    }

    const phone = payload?.from || payload?.phone || 'unknown';
    const text = payload?.text?.body || payload?.message || payload?.body || '';
    const imageUrl = payload?.image?.url || payload?.imageUrl;
    if (!text && !imageUrl) { res.json({ ok: true, skipped: true }); return; }

    const result = await processMessage({ phone, message: text || '', imageUrl });
    res.json({ ok: true, intent: result.intent, escalated: result.escalated });
  });

  app.post('/api/test', async (req: Request, res: Response) => {
    const { phone, message, clientName, imageUrl } = req.body || {};
    if (!phone || (!message && !imageUrl)) {
      res.status(400).json({ ok: false, error: 'phone and message (or imageUrl) required' });
      return;
    }
    const result = await processMessage({ phone, message: message || '', clientName, imageUrl });
    res.json({
      ok: true,
      bot_response: result.botResponse,
      intent_detected: result.intent,
      escalated: result.escalated,
      quote: result.quote || null,
      business_state: {
        active_conversations: Array.from(store.conversations.values()).filter(c => c.status === 'active').length,
        leads_today: store.metrics.quotesToday,
        visitas_agendadas: store.metrics.lessonsBooked,
        senas_visita_cobradas: store.metrics.senasCobradas,
        leads_calificados: store.students.length,
        follow_ups_proximos: store.examSlots.length,
      },
      latency_ms: result.latencyMs,
    });
  });

  app.get('/admin-api/conversations', (_req, res) => {
    const list = Array.from(store.conversations.values())
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    res.json({ ok: true, total: list.length, conversations: list });
  });

  app.get('/admin-api/conversations/:phone', (req, res) => {
    const c = store.conversations.get(req.params.phone);
    if (!c) { res.status(404).json({ ok: false }); return; }
    res.json({ ok: true, conversation: c });
  });

  app.get('/admin-api/quotes', (_req, res) => {
    const sorted = [...store.quotes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    res.json({ ok: true, total: sorted.length, quotes: sorted });
  });

  app.get('/admin-api/lessons', (_req, res) => {
    const now = new Date().toISOString();
    const upcoming = store.lessons
      .filter(l => l.estado === 'confirmada' && l.fecha >= now)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
    res.json({ ok: true, total: upcoming.length, lessons: upcoming });
  });

  app.get('/admin-api/students', (_req, res) => {
    const sorted = [...store.students].sort((a, b) => b.clasesTomadas - a.clasesTomadas);
    res.json({ ok: true, total: sorted.length, students: sorted });
  });

  app.get('/admin-api/exams', (_req, res) => {
    const sorted = [...store.examSlots].sort((a, b) => a.fechaExamen.localeCompare(b.fechaExamen));
    res.json({ ok: true, total: sorted.length, exams: sorted });
  });

  app.get('/admin-api/metrics', (_req, res) => {
    const lats = store.metrics.latencies;
    const avg = lats.length ? Math.round(lats.reduce((a, b) => a + b, 0) / lats.length) : 0;
    const today = new Date().toISOString().slice(0, 10);
    const intentCounts: Record<string, number> = {};
    for (const c of store.conversations.values()) {
      for (const m of c.messages) if (m.intent) intentCounts[m.intent] = (intentCounts[m.intent] || 0) + 1;
    }
    const quotedToday = store.quotes.filter(q => q.createdAt.slice(0, 10) === today).length;
    const bookedToday = store.lessons.filter(l => l.createdAt.slice(0, 10) === today && l.estado === 'confirmada').length;
    const topPackages = Array.from(store.metrics.topPackages.entries()).sort((a, b) => b[1] - a[1]);
    res.json({
      ok: true,
      kpis: {
        conversations_total: store.metrics.totalConversations,
        resolved_without_human: store.metrics.resolvedWithoutHuman,
        escalations: store.metrics.escalations,
        resolution_rate_pct: store.metrics.totalConversations
          ? Math.round((store.metrics.resolvedWithoutHuman / store.metrics.totalConversations) * 100)
          : 0,
        avg_latency_ms: avg,
        quotes_today: store.metrics.quotesToday,
        quotes_total: store.quotes.length,
        lessons_booked: store.metrics.lessonsBooked,
        senas_cobradas: store.metrics.senasCobradas,
        students_total: store.students.length,
        upcoming_exams: store.examSlots.length,
        quoted_today: quotedToday,
        booked_today: bookedToday,
      },
      top_intents: Object.entries(intentCounts).sort((a, b) => b[1] - a[1]).slice(0, 7),
      top_packages: topPackages.slice(0, 6),
    });
  });

  app.get('/admin-api/config', (_req, res) => {
    res.json({ ok: true, tenant: DEMO_TENANT });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('app_error', err);
    res.status(500).json({ ok: false, error: err.message });
  });

  return app;
}
