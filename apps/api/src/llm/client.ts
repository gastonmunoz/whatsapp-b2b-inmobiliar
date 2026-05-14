import Anthropic from '@anthropic-ai/sdk';
import { systemPrompt } from './prompts';
import { Intent } from '../intent/classifier';

const apiKey = process.env.ANTHROPIC_API_KEY;
const client = apiKey ? new Anthropic({ apiKey }) : null;

export interface LlmContext {
  intent: Intent;
  conversationHistory: { role: 'user' | 'assistant'; content: string }[];
  userMessage: string;
}

export interface VisionResult {
  documentGuess: 'dni' | 'recibo_sueldo' | 'comprobante_pago' | 'otro';
  notes: string;
}

// TODO V2: vision real para DNI / recibo sueldo / comprobante MP
export async function analyzeReference(_imageUrl: string): Promise<VisionResult> {
  return {
    documentGuess: 'recibo_sueldo',
    notes: 'recibo de sueldo detectado, sueldo neto suficiente para 3x el alquiler en propiedades hasta ARS 700k/mes',
  };
}

export async function generateBotReply(ctx: LlmContext): Promise<string> {
  if (!client) {
    return mockReply(ctx);
  }
  try {
    const resp = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 400,
      system: systemPrompt(),
      messages: [
        ...ctx.conversationHistory.slice(-6).map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: `[intent=${ctx.intent}] ${ctx.userMessage}` },
      ],
    });
    const block = resp.content[0];
    if (block.type === 'text') return block.text;
    return mockReply(ctx);
  } catch (e) {
    console.error('llm_error', e);
    return mockReply(ctx);
  }
}

function mockReply(ctx: LlmContext): string {
  switch (ctx.intent) {
    case 'property_inquiry':
      return '¡Hola! Soy el asistente de Inmobiliaria Caballito Norte 🏠\nTe paso opciones disponibles:\n• Olleros 2400 · 3 amb 78m² · ARS 750.000 + expensas\n• Rivadavia 5100 · 2 amb 52m² · ARS 480.000 + expensas\n• Gascon 1200 · monoambiente 38m² · ARS 320.000 + expensas\n¿Cual te tira? Te paso ficha completa.';
    case 'qualify_lead':
      return 'Buenisimo. Para encontrarte algo bueno necesito:\n• Presupuesto maximo mensual\n• Garantia disponible (propietaria CABA/GBA, seguro caucion o recibo sueldo)\n• Fecha tentativa de mudanza\n• Integrantes y mascotas\n• Trabajo (relacion dependencia / monotributo)\n¿Me pasas?';
    case 'book_visit':
      return 'Listo, agendamos visita 📍 Para esta semana tengo:\n• Mañana jueves 16:00 con Lucas\n• Mañana jueves 17:30 con Lucas\n• Viernes 18:30 con Carolina\n¿Cual te queda? Decime tambien tu nombre y un telefono de contacto.';
    case 'reschedule':
      return 'Sin drama, movemos la visita. Decime nuevo dia y franja horaria. Si avisas con menos de 2hs puede que el agente ya este en otra zona.';
    case 'cancel':
      return 'Listo, cancelo la visita. Si queres te aviso cuando salga algo similar en zona o presupuesto, decime que estabas buscando 🔑';
    case 'check_status':
      return 'Te chequeo 📋 Tu visita esta confirmada manana 17:30 en Olleros 2400 con Lucas. El agente llega 5 min antes. Si necesitas el telefono directo de Lucas, te lo paso.';
    case 'follow_up':
      return 'Anotado tu busqueda 🔑 Te aviso apenas entre algo:\n• 2 o 3 amb en Caballito/Almagro\n• Hasta ARS 600.000 + expensas\n• Acepta mascotas\nTambien podes ir mirando ficha de las que tenemos publicadas hoy.';
    case 'garantia_info':
      return '📋 Opciones de garantia que aceptamos:\n• Propietaria CABA o GBA (no provincia)\n• Seguro de caucion (Galicia, Sancor, BBVA) — aprobacion 48hs, costo ~1 alquiler\n• Recibo de sueldo en relacion de dependencia (sueldo neto 3x el alquiler)\nPara monotributo se evalua con facturacion 6 meses. ¿Cual te conviene?';
    case 'alternative_properties':
      return 'Buenisimo, te tiro alternativas similares ✨\n• Rivadavia 5100 · 2 amb 52m² · ARS 480.000\n• Olleros 2410 · 2 amb al frente · ARS 550.000\n• Gascon 1200 · monoambiente 38m² · ARS 320.000\nTodas en Caballito/Villa Urquiza, garantia flexible. ¿Cual te interesa para visita?';
    case 'payment_info':
      return 'Para reservar la propiedad: 1 mes adelantado + 1 mes deposito + comision (segun ley vigente). Te paso link MP por sena de visita ARS 5.000 (se descuenta de la reserva si avanzas). Comprobantes contra escribano.';
    case 'shop_info':
      return 'Inmobiliaria Caballito Norte 🏠 Av. Acoyte 480, CABA. Lun-Vie 9-19hs, Sab 10-14hs. Operamos Caballito, Almagro, Boedo, Villa Crespo, Parque Chacabuco, Flores. ¿Buscas alquiler o venta? ¿Que zona y presupuesto?';
    case 'human_handoff':
      return 'Te paso con Mariana (la duena) ahora. Te contesta por aca en minutos. Mientras tanto contame que paso asi llega con contexto.';
    default:
      return 'Hola! Soy el asistente de Inmobiliaria Caballito Norte. Puedo pasarte propiedades en alquiler o venta, calificar tu busqueda y agendarte visita con un agente. ¿Que estas buscando?';
  }
}
