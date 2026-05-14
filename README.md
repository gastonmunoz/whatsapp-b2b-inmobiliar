# InmobiliAR

> Bot WhatsApp B2B para inmobiliarias chicas/medianas AMBA: califica leads, agenda visitas, explica garantia y hace follow-up post-visita.

**Vertical target:** Inmobiliarias chicas y medianas de AMBA (1-8 agentes, 30-300 leads/mes) que hoy responden WhatsApp a mano y pierden 40-60% por demora.

**Lo que vende este producto:** una inmobiliaria gasta ARS 200k-800k/mes en ZonaProp y similares. Le tira 90 WhatsApps por anuncio. 70% repite las mismas preguntas (precio, expensas, garantia). El bot responde en 10 segundos, califica, agenda con el agente de zona y solo le manda al panel los leads listos.

## Conversacion ejemplo

```
Cliente: "hola, vi el aviso del 3 amb en Olleros 2400, ¿esta disponible?"

Bot: "¡Hola! Soy el asistente de Inmobiliaria Caballito Norte 🏠
     Sí, sigue disponible.
     📍 Olleros 2400 · 3 amb 78m² + balcon
     💵 ARS 750.000 + ARS 180.000 expensas
     🐶 Acepta mascotas chicas
     📋 Garantia propietaria CABA o seguro caucion
     ¿Queres agendar visita?"

Cliente: "que garantia aceptan? mi tio tiene depto en La Plata"

Bot: "Para CABA pedimos propietaria de CABA/GBA (no provincia interior).
     Alternativas: seguro caucion Galicia/Sancor/BBVA (48hs) o recibo
     sueldo 3x. ¿Cual te queda?"

Cliente: "seguro caucion. quiero verlo mañana a la tarde"

Bot: "Listo. Mañana tengo:
     • 16:00 con Lucas
     • 17:30 con Lucas
     • 18:30 con Carolina
     ¿Cual? Decime nombre y telefono."
```

## Stack

Monorepo Turborepo:

- **apps/api**: Express + TypeScript + Anthropic SDK (Sonnet 4.5). State in-memory.
- **apps/web**: Next.js 14 App Router + Tailwind + shadcn-style components. Panel admin demo.

## Setup local

```bash
pnpm install
# api
cd apps/api && cp .env.example .env  # llenar ANTHROPIC_API_KEY
pnpm dev
# en otra terminal:
cd apps/web && cp .env.example .env
pnpm dev
```

API en `http://localhost:3001`, panel en `http://localhost:3000`.

## Endpoints API

```bash
# Health + estado del negocio demo
curl http://localhost:3001/

# Probar el bot sin Kapso (golden path para vender)
curl -X POST http://localhost:3001/api/test \
  -H "Content-Type: application/json" \
  -d '{"phone":"+5491150000000","message":"hola, vi el aviso de Olleros 2400, sigue disponible?"}'

# Endpoints admin (lo que consume el panel)
curl http://localhost:3001/admin-api/metrics
curl http://localhost:3001/admin-api/conversations
curl http://localhost:3001/admin-api/quotes        # leads / consultas
curl http://localhost:3001/admin-api/lessons       # visitas agendadas
curl http://localhost:3001/admin-api/students      # leads calificados
curl http://localhost:3001/admin-api/exams         # seguimientos
curl http://localhost:3001/admin-api/config        # config del negocio demo
```

## Variables de entorno

**apps/api:**
- `ANTHROPIC_API_KEY` — clave Anthropic (Sonnet 4.5)
- `KAPSO_API_KEY`, `KAPSO_WEBHOOK_SECRET`, `KAPSO_BASE_URL` — credenciales BSP WhatsApp
- `ALLOWED_ORIGINS` — origenes CORS (URL del panel)
- `NODE_ENV` — production/development

**apps/web:**
- `NEXT_PUBLIC_API_URL` — URL publica de la API

## Conectar a Kapso

1. En Kapso (kapso.ai), crear app y obtener API key + webhook secret
2. Setear el webhook a `https://<tu-api>.vercel.app/api/webhook`
3. Configurar el numero WhatsApp Business asociado
4. Probar enviando mensaje al numero — el bot responde en <2s

## Aviso importante

**MVP sin DB, multi-tenant ni auth.** Single tenant demo precargado (Inmobiliaria Caballito Norte), state en memoria — se reinicia con cold starts en Vercel. Para version vendible agregar:
- Supabase + auth (multi-business real)
- Integracion Google Calendar por agente
- Integracion Tokko / Octopus / HubSpot CRM
- Webhook MercadoPago para senas de visita
- Vision real para DNI / recibos / comprobantes
- Cron jobs reales para recordatorios pre-visita y follow-up post-visita

## Para vender este bot

- **Quien paga:** dueña/o inmobiliaria chica/mediana AMBA (1-8 agentes, factura ARS 8M-50M/mes). Hoy paga ARS 200k-800k a portales + ARS 800k a recepcionista. Le ofreces ahorro neto y mejor tasa de conversion.
- **ROI:** 40-60% de leads se pierden por demora >2hs. Cada lead perdido = ARS 80k-400k de comision. El bot recupera el 50%+ de esa fuga.
- **Pricing:** Starter ARS 45k, Pro ARS 85k, Premium ARS 180k mensual. Setup ARS 80k para carga de stock + integraciones.
- **Pitch corto:** "Tu equipo se gasta 4 horas/dia respondiendo lo mismo. El bot tarda 10 segundos por lead y solo te pasa los calificados. Probas el panel demo en 1 minuto."
- **Donde encontrarlos:** CUCICBA, CIA, grupos Facebook inmobiliarias AMBA, LinkedIn martilleros, Expo Inmobiliaria CABA.
