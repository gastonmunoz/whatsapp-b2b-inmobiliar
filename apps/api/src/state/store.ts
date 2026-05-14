export interface Quote {
  id: string;
  clientPhone: string;
  paqueteId: string;
  paqueteNombre: string;
  vehiculo: string;
  precio: number;
  estado: 'pendiente' | 'reservada' | 'perdida' | 'pagada';
  createdAt: string;
}

export interface Lesson {
  id: string;
  clientPhone: string;
  clientName?: string;
  instructor: string;
  vehiculo: string;
  zonaRecoge: string;
  fecha: string;
  duracionMin: number;
  estado: 'confirmada' | 'cancelada' | 'completada' | 'no_show';
  createdAt: string;
}

export interface StudentProgress {
  id: string;
  phone: string;
  nombre: string;
  edad: number;
  paqueteNombre: string;
  vehiculo: string;
  clasesTotales: number;
  clasesTomadas: number;
  proximaFecha?: string;
  examenAgendado?: string;
}

export interface ExamSlot {
  id: string;
  clientPhone: string;
  clientName: string;
  fechaExamen: string;
  tipo: 'practico' | 'teorico';
  acompanamiento: boolean;
}

export interface ConversationMessage {
  role: 'user' | 'bot';
  text: string;
  intent?: string;
  ts: string;
}

export interface Conversation {
  phone: string;
  clientName?: string;
  messages: ConversationMessage[];
  lastIntent?: string;
  quotes: Quote[];
  lessons: Lesson[];
  status: 'active' | 'escalated' | 'closed';
  startedAt: string;
  updatedAt: string;
}

export interface BusinessMetrics {
  quotesToday: number;
  lessonsBooked: number;
  senasCobradas: number;
  topPackages: Map<string, number>;
  totalConversations: number;
  resolvedWithoutHuman: number;
  escalations: number;
  latencies: number[];
}

class Store {
  conversations: Map<string, Conversation> = new Map();
  quotes: Quote[] = [];
  lessons: Lesson[] = [];
  students: StudentProgress[] = [];
  examSlots: ExamSlot[] = [];
  processedMessageIds: Set<string> = new Set();
  metrics: BusinessMetrics = {
    quotesToday: 0,
    lessonsBooked: 0,
    senasCobradas: 0,
    topPackages: new Map(),
    totalConversations: 0,
    resolvedWithoutHuman: 0,
    escalations: 0,
    latencies: [],
  };
  startedAt = new Date().toISOString();

  constructor() {
    this.seedDemo();
  }

  private seedDemo() {
    const today = new Date();
    const iso = (d: Date) => d.toISOString();
    const addDays = (n: number, h = 0, m = 0) => { const d = new Date(today); d.setDate(d.getDate() + n); d.setHours(h, m, 0, 0); return d; };
    const tsAgo = (mins: number) => { const d = new Date(today); d.setMinutes(d.getMinutes() - mins); return iso(d); };

    const seedQuote = (q: Quote) => {
      this.quotes.push(q);
      this.metrics.topPackages.set(q.paqueteNombre, (this.metrics.topPackages.get(q.paqueteNombre) || 0) + 1);
      if (q.createdAt.slice(0, 10) === today.toISOString().slice(0, 10)) this.metrics.quotesToday++;
    };

    const seedLesson = (l: Lesson) => {
      this.lessons.push(l);
      if (l.estado === 'confirmada' || l.estado === 'completada') this.metrics.lessonsBooked++;
    };

    seedQuote({ id: 'q1', clientPhone: '+5491133331111', paqueteId: 'olleros-2400', paqueteNombre: 'Olleros 2400 · 3 amb 78m² + balcon', vehiculo: 'alquiler', precio: 750000, estado: 'reservada', createdAt: tsAgo(2880) });
    seedQuote({ id: 'q2', clientPhone: '+5491144442222', paqueteId: 'rivadavia-5100', paqueteNombre: 'Rivadavia 5100 · 2 amb 52m² al frente', vehiculo: 'alquiler', precio: 480000, estado: 'reservada', createdAt: tsAgo(180) });
    seedQuote({ id: 'q3', clientPhone: '+5491155553333', paqueteId: 'gascon-1200', paqueteNombre: 'Gascon 1200 · monoambiente 38m²', vehiculo: 'alquiler', precio: 320000, estado: 'pendiente', createdAt: tsAgo(95) });
    seedQuote({ id: 'q4', clientPhone: '+5491166664444', paqueteId: 'mexico-4500', paqueteNombre: 'Mexico 4500 · PH 3 amb con patio', vehiculo: 'alquiler', precio: 690000, estado: 'pendiente', createdAt: tsAgo(40) });
    seedQuote({ id: 'q5', clientPhone: '+5491177775555', paqueteId: 'corrientes-5500', paqueteNombre: 'Corrientes 5500 · 4 amb 110m² + cochera', vehiculo: 'alquiler', precio: 1100000, estado: 'reservada', createdAt: tsAgo(20) });
    seedQuote({ id: 'q6', clientPhone: '+5491188886666', paqueteId: 'venta-rivadavia-4800', paqueteNombre: 'Rivadavia 4800 · 3 amb venta USD 215.000', vehiculo: 'venta', precio: 215000, estado: 'pagada', createdAt: tsAgo(1440) });
    seedQuote({ id: 'q7', clientPhone: '+5491133331111', paqueteId: 'olleros-2410', paqueteNombre: 'Olleros 2410 · 2 amb al frente', vehiculo: 'alquiler', precio: 550000, estado: 'pagada', createdAt: tsAgo(720) });
    this.metrics.senasCobradas = 5000 * 7;

    seedLesson({ id: 'l1', clientPhone: '+5491133331111', clientName: 'Brenda Salas', instructor: 'Lucas', vehiculo: 'Olleros 2400 · 3 amb', zonaRecoge: 'Villa Urquiza', fecha: addDays(0, 18, 0).toISOString(), duracionMin: 30, estado: 'confirmada', createdAt: tsAgo(300) });
    seedLesson({ id: 'l2', clientPhone: '+5491144442222', clientName: 'Tomas Vidal', instructor: 'Lucas', vehiculo: 'Rivadavia 5100 · 2 amb', zonaRecoge: 'Caballito', fecha: addDays(1, 11, 0).toISOString(), duracionMin: 30, estado: 'confirmada', createdAt: tsAgo(170) });
    seedLesson({ id: 'l3', clientPhone: '+5491155553333', clientName: 'Yamila Ortiz', instructor: 'Carolina', vehiculo: 'Gascon 1200 · monoamb', zonaRecoge: 'Almagro', fecha: addDays(1, 16, 0).toISOString(), duracionMin: 30, estado: 'confirmada', createdAt: tsAgo(90) });
    seedLesson({ id: 'l4', clientPhone: '+5491166664444', clientName: 'Felipe Ramos', instructor: 'Carolina', vehiculo: 'Mexico 4500 · PH con patio', zonaRecoge: 'Boedo', fecha: addDays(2, 12, 0).toISOString(), duracionMin: 30, estado: 'confirmada', createdAt: tsAgo(30) });
    seedLesson({ id: 'l5', clientPhone: '+5491177775555', clientName: 'Lucia Marquez', instructor: 'Martin', vehiculo: 'Corrientes 5500 · 4 amb + cochera', zonaRecoge: 'Villa Crespo', fecha: addDays(3, 17, 0).toISOString(), duracionMin: 30, estado: 'confirmada', createdAt: tsAgo(15) });
    seedLesson({ id: 'l6', clientPhone: '+5491188886666', clientName: 'Diego Funes', instructor: 'Lucas', vehiculo: 'Rivadavia 4800 · venta USD', zonaRecoge: 'Caballito', fecha: addDays(-1, 14, 0).toISOString(), duracionMin: 45, estado: 'completada', createdAt: tsAgo(1440) });

    this.students.push(
      { id: 's1', phone: '+5491133331111', nombre: 'Brenda Salas', edad: 7, paqueteNombre: 'Calificado · busca 3 amb Caballito · garantia seguro caucion', vehiculo: 'lead-hot', clasesTotales: 3, clasesTomadas: 7, proximaFecha: addDays(0, 18, 0).toISOString(), examenAgendado: addDays(8, 0, 0).toISOString() },
      { id: 's2', phone: '+5491144442222', nombre: 'Tomas Vidal', edad: 2, paqueteNombre: 'Calificado · busca 2 amb Caballito · garantia propietaria CABA', vehiculo: 'lead-warm', clasesTotales: 1, clasesTomadas: 2, proximaFecha: addDays(1, 11, 0).toISOString() },
      { id: 's3', phone: '+5491155553333', nombre: 'Yamila Ortiz', edad: 1, paqueteNombre: 'Nuevo · busca monoambiente Almagro', vehiculo: 'lead-new', clasesTotales: 0, clasesTomadas: 1, proximaFecha: addDays(1, 16, 0).toISOString() },
      { id: 's4', phone: '+5491177775555', nombre: 'Lucia Marquez', edad: 12, paqueteNombre: 'Calificado · busca 4 amb Villa Crespo · sueldo neto 4M', vehiculo: 'lead-hot', clasesTotales: 4, clasesTomadas: 12, proximaFecha: addDays(3, 17, 0).toISOString(), examenAgendado: addDays(14, 0, 0).toISOString() },
      { id: 's5', phone: '+5491166664444', nombre: 'Felipe Ramos', edad: 4, paqueteNombre: 'Calificado · busca PH con patio · acepta mascotas', vehiculo: 'lead-warm', clasesTotales: 2, clasesTomadas: 4, proximaFecha: addDays(2, 12, 0).toISOString(), examenAgendado: addDays(20, 0, 0).toISOString() },
    );

    this.examSlots.push(
      { id: 'e1', clientPhone: '+5491133331111', clientName: 'Brenda Salas → Follow-up post-visita Olleros', fechaExamen: addDays(0, 20, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e2', clientPhone: '+5491177775555', clientName: 'Lucia Marquez → Mandar ficha Corrientes 5500', fechaExamen: addDays(1, 11, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e3', clientPhone: '+5491166664444', clientName: 'Felipe Ramos → Decision PH Mexico 4500', fechaExamen: addDays(3, 10, 0).toISOString(), tipo: 'teorico', acompanamiento: false },
      { id: 'e4', clientPhone: '+5491155557777', clientName: 'Mariana Echeverria → Visita Rivadavia 5100', fechaExamen: addDays(2, 18, 0).toISOString(), tipo: 'practico', acompanamiento: true },
      { id: 'e5', clientPhone: '+5491122223333', clientName: 'Pablo Yannelli → Banco aprobacion credito UVA', fechaExamen: addDays(5, 9, 0).toISOString(), tipo: 'teorico', acompanamiento: false },
    );

    const convo = (phone: string, clientName: string, msgs: ConversationMessage[], status: Conversation['status'] = 'closed', intent = 'shop_info') => {
      this.conversations.set(phone, {
        phone, clientName, messages: msgs, lastIntent: intent, quotes: [], lessons: [],
        status, startedAt: msgs[0]?.ts || iso(today), updatedAt: msgs[msgs.length - 1]?.ts || iso(today),
      });
      this.metrics.totalConversations++;
      if (status !== 'escalated') this.metrics.resolvedWithoutHuman++;
      else this.metrics.escalations++;
    };

    convo('+5491144442222', 'Tomas Vidal', [
      { role: 'user', text: 'hola, vi el aviso del 2 amb en Rivadavia 5100, ¿sigue disponible?', ts: tsAgo(180), intent: 'property_inquiry' },
      { role: 'bot', text: 'Hola! 🏠 Si, sigue disponible. Te paso ficha:\n📍 Rivadavia 5100 · 2 amb 52m² al frente\n💵 ARS 480.000 + ARS 95.000 expensas\n📋 Garantia propietaria CABA o seguro caucion\n¿Queres agendar visita?', ts: tsAgo(179) },
      { role: 'user', text: 'que garantia aceptan? mi vieja tiene depto en Mar del Plata', ts: tsAgo(175), intent: 'garantia_info' },
      { role: 'bot', text: 'Para CABA pedimos garantia propietaria de CABA o GBA (no de provincia interior). Alternativas: seguro caucion Galicia/Sancor/BBVA (aprueba 48hs) o recibo sueldo 3x el alquiler. ¿Te sirve alguna?', ts: tsAgo(174) },
      { role: 'user', text: 'seguro me sirve. quiero verlo mañana', ts: tsAgo(172), intent: 'book_visit' },
      { role: 'bot', text: 'Listo. Mañana jueves tengo:\n• 11:00 con Lucas\n• 16:00 con Lucas\n• 18:30 con Carolina\n¿Cual te queda? Decime nombre y telefono.', ts: tsAgo(171) },
    ], 'closed', 'book_visit');

    convo('+5491133331111', 'Brenda Salas', [
      { role: 'user', text: 'hola, sigue en pie la visita de las 6?', ts: tsAgo(150), intent: 'check_status' },
      { role: 'bot', text: 'Hola Bren! 📋 Si, confirmada hoy 18:00 en Olleros 2400 con Lucas. El agente llega 5 min antes. Si necesitas el telefono directo de Lucas te lo paso.', ts: tsAgo(149) },
    ], 'closed', 'check_status');

    convo('+5491155553333', 'Yamila Ortiz', [
      { role: 'user', text: 'busco monoambiente en Almagro, hasta 350 mil', ts: tsAgo(95), intent: 'qualify_lead' },
      { role: 'bot', text: '🏠 Tengo Gascon 1200 · monoamb 38m² · ARS 320.000 + ARS 70.000 expensas, edificio nuevo con amenities, disponible 15/05. ¿Querias verlo? Aprovecho y te pregunto: garantia disponible y fecha mudanza?', ts: tsAgo(94) },
    ], 'active', 'qualify_lead');

    convo('+5491188886666', 'Diego Funes', [
      { role: 'user', text: 'quiero comprar 3 amb en Caballito con credito UVA Banco Nacion', ts: tsAgo(40), intent: 'property_inquiry' },
      { role: 'bot', text: 'Tengo dos aptas credito UVA:\n• Rivadavia 4800 · 3 amb 80m² + cochera · USD 215.000\n• Yerbal 2300 · 2 amb 55m² · USD 145.000\nTe mando ficha tecnica para el banco. ¿Tenes pre-aprobacion del Nacion?', ts: tsAgo(39) },
      { role: 'user', text: 'si, hasta 200 mil USD me aprobaron', ts: tsAgo(38), intent: 'qualify_lead' },
      { role: 'bot', text: 'Buenisimo, Yerbal 2300 (USD 145.000) te entra holgado. Te agendo visita con Lucas? Necesito tu nombre completo, DNI y CUIT para preparar el legajo paralelo a la visita.', ts: tsAgo(37) },
    ], 'closed', 'qualify_lead');

    convo('+5491199997777', 'Cliente queja', [
      { role: 'user', text: 'fui a la visita y el depto no era como en las fotos, perdi el viaje desde Tigre', ts: tsAgo(20), intent: 'human_handoff' },
      { role: 'bot', text: 'Lamento eso. Le aviso ahora mismo a Mariana, te contacta en minutos por aca. Si podes contarme que diferencia notaste asi llega con contexto y lo resolvemos hoy.', ts: tsAgo(19) },
    ], 'escalated', 'human_handoff');

    this.metrics.latencies.push(720, 880, 940, 810, 1120, 690, 950, 1050);
  }
}

export const store = new Store();
