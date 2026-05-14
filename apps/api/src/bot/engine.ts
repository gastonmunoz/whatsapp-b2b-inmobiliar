import { classifyIntentHeuristic, Intent } from '../intent/classifier';
import { generateBotReply, analyzeReference } from '../llm/client';
import { DEMO_TENANT } from '../tenant/demo-tenant';
import { store, Quote } from '../state/store';

export interface ProcessInput {
  phone: string;
  message: string;
  clientName?: string;
  imageUrl?: string;
}

export interface ProcessResult {
  botResponse: string;
  intent: Intent;
  escalated: boolean;
  latencyMs: number;
  quote?: Quote;
}

export async function processMessage(input: ProcessInput): Promise<ProcessResult> {
  const { phone, message, clientName, imageUrl } = input;
  const start = Date.now();

  let convo = store.conversations.get(phone);
  if (!convo) {
    convo = {
      phone,
      clientName,
      messages: [],
      quotes: [],
      lessons: [],
      status: 'active',
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.conversations.set(phone, convo);
    store.metrics.totalConversations++;
  }
  if (clientName && !convo.clientName) convo.clientName = clientName;

  let botResponse: string;
  let intent: Intent;
  let generatedQuote: Quote | undefined;

  if (imageUrl) {
    intent = 'payment_info';
    convo.messages.push({ role: 'user', text: `[imagen adjunta] ${message}`, intent, ts: new Date().toISOString() });
    convo.lastIntent = intent;
    const vision = await analyzeReference(imageUrl);
    botResponse = `Recibi tu ${vision.documentGuess === 'recibo_sueldo' ? 'recibo de sueldo' : vision.documentGuess === 'dni' ? 'DNI' : vision.documentGuess === 'comprobante_pago' ? 'comprobante' : 'imagen'} 📋 ${vision.notes}. En breve te confirmamos los siguientes pasos.`;
  } else {
    intent = classifyIntentHeuristic(message);
    convo.messages.push({ role: 'user', text: message, intent, ts: new Date().toISOString() });
    convo.lastIntent = intent;

    if (intent === 'property_inquiry' || intent === 'book_visit' || intent === 'qualify_lead' || intent === 'alternative_properties') {
      const t = message.toLowerCase();
      let producto = DEMO_TENANT.productos.find(p => p.id === 'olleros-2400');
      if (t.includes('olleros 2400') || t.includes('olleros2400')) producto = DEMO_TENANT.productos.find(p => p.id === 'olleros-2400');
      else if (t.includes('olleros 2410') || t.includes('olleros2410')) producto = DEMO_TENANT.productos.find(p => p.id === 'olleros-2410');
      else if (t.includes('rivadavia 5100')) producto = DEMO_TENANT.productos.find(p => p.id === 'rivadavia-5100');
      else if (t.includes('rivadavia 4800')) producto = DEMO_TENANT.productos.find(p => p.id === 'venta-rivadavia-4800');
      else if (t.includes('gascon')) producto = DEMO_TENANT.productos.find(p => p.id === 'gascon-1200');
      else if (t.includes('mexico 4500')) producto = DEMO_TENANT.productos.find(p => p.id === 'mexico-4500');
      else if (t.includes('mexico 4200')) producto = DEMO_TENANT.productos.find(p => p.id === 'venta-mexico-4200');
      else if (t.includes('corrientes 5500')) producto = DEMO_TENANT.productos.find(p => p.id === 'corrientes-5500');
      else if (t.includes('corrientes 5700')) producto = DEMO_TENANT.productos.find(p => p.id === 'av-corrientes-5700');
      else if (t.includes('yerbal')) producto = DEMO_TENANT.productos.find(p => p.id === 'venta-yerbal-2300');
      else if (t.includes('acoyte')) producto = DEMO_TENANT.productos.find(p => p.id === 'venta-acoyte-700');
      else if (t.includes('cordoba')) producto = DEMO_TENANT.productos.find(p => p.id === 'cordoba-4900');
      else if (t.includes('monoambiente')) producto = DEMO_TENANT.productos.find(p => p.id === 'gascon-1200');
      else if (t.includes('ph') || t.includes('patio')) producto = DEMO_TENANT.productos.find(p => p.id === 'mexico-4500');
      else if (t.includes('cochera')) producto = DEMO_TENANT.productos.find(p => p.id === 'corrientes-5500');
      else if (t.includes('venta') || t.includes('comprar') || t.includes('credito') || t.includes('hipotecario')) producto = DEMO_TENANT.productos.find(p => p.id === 'venta-rivadavia-4800');

      if (producto) {
        generatedQuote = {
          id: `q-${Date.now()}`,
          clientPhone: phone,
          paqueteId: producto.id,
          paqueteNombre: producto.nombre,
          vehiculo: producto.tipo,
          precio: producto.precio,
          estado: 'pendiente',
          createdAt: new Date().toISOString(),
        };
        store.quotes.push(generatedQuote);
        convo.quotes.push(generatedQuote);
        store.metrics.quotesToday++;
        store.metrics.topPackages.set(producto.nombre, (store.metrics.topPackages.get(producto.nombre) || 0) + 1);
      }
    }

    const history = convo.messages.slice(-6).map(m => ({
      role: (m.role === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
      content: m.text,
    }));

    botResponse = await generateBotReply({ intent, conversationHistory: history, userMessage: message });
  }

  convo.messages.push({ role: 'bot', text: botResponse, ts: new Date().toISOString() });
  convo.updatedAt = new Date().toISOString();

  const escalated = intent === 'human_handoff';
  if (escalated) {
    convo.status = 'escalated';
    store.metrics.escalations++;
  } else {
    store.metrics.resolvedWithoutHuman++;
  }

  const latencyMs = Date.now() - start;
  store.metrics.latencies.push(latencyMs);
  if (store.metrics.latencies.length > 100) store.metrics.latencies.shift();

  return { botResponse, intent, escalated, latencyMs, quote: generatedQuote };
}
