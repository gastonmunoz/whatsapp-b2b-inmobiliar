export type Intent =
  | 'property_inquiry'
  | 'qualify_lead'
  | 'book_visit'
  | 'reschedule'
  | 'cancel'
  | 'check_status'
  | 'follow_up'
  | 'garantia_info'
  | 'alternative_properties'
  | 'payment_info'
  | 'shop_info'
  | 'human_handoff';

const HANDOFF_KEYWORDS = [
  'hablar con un humano', 'hablar con alguien', 'hablar con mariana', 'hablar con la duena',
  'queja', 'reclamo', 'me cobraron mal', 'caso urgente', 'abogado',
];

const FOLLOWUP_KEYWORDS = [
  'avisame cuando salga', 'mandame propiedades', 'recordame', 'guardame busqueda', 'busco algo asi', 'cuando tengas algo',
];

const STATUS_KEYWORDS = [
  'mi visita', 'cuando tengo la visita', 'me confirmaste la visita', 'sigue en pie', 'se confirmo',
];

const PAYMENT_KEYWORDS = [
  'como pago', 'sena', 'sena de reserva', 'transferencia', 'cbu', 'alias', 'mercadopago', 'tarjeta',
  'comprobante', 'pasame el alias', 'datos para depositar', 'link de pago', 'reservar propiedad',
];

const GARANTIA_KEYWORDS = [
  'garantia', 'garante', 'seguro de caucion', 'recibo de sueldo', 'tio en la plata', 'propiedad en provincia',
  'que garantia piden', 'que garantia aceptan', 'que requisitos',
];

export function classifyIntentHeuristic(text: string): Intent {
  const t = text.toLowerCase();

  if (HANDOFF_KEYWORDS.some(k => t.includes(k))) return 'human_handoff';
  if (GARANTIA_KEYWORDS.some(k => t.includes(k))) return 'garantia_info';
  if (FOLLOWUP_KEYWORDS.some(k => t.includes(k))) return 'follow_up';
  if (STATUS_KEYWORDS.some(k => t.includes(k))) return 'check_status';
  if (PAYMENT_KEYWORDS.some(k => t.includes(k))) return 'payment_info';

  if (/(cancelar|cancelo|no voy a poder ir|cancela la visita)/.test(t)) return 'cancel';
  if (/(reagendar|mover la visita|cambiar la visita|cambiar de horario|otro dia|otra fecha|otra hora)/.test(t)) return 'reschedule';
  if (/(otra propiedad|otro depto|otro departamento|tenes algo parecido|alternativa|similar|opciones)/.test(t)) return 'alternative_properties';
  if (/(quiero verlo|quiero visitar|agendar visita|conocer el depto|sacar turno|ir a ver|cuando puedo ir|verla|visitarlo|visitarla)/.test(t)) return 'book_visit';
  if (/(presupuesto|cuanto puedo pagar|hasta cuanto|integrantes|cuantos somos|mascotas|trabajo en|gano|sueldo|me mudo)/.test(t)) return 'qualify_lead';
  if (/(disponible|sigue disponible|aviso|olleros|rivadavia|mexico|gascon|corrientes|yerbal|acoyte|cordoba|el aviso|el depto|el departamento|la propiedad|el ph|monoambiente|2 amb|3 amb|4 amb)/.test(t)) return 'property_inquiry';
  if (/(precio|cuanto sale|cuanto cuesta|cuanto piden|valor|alquiler|venta)/.test(t)) return 'property_inquiry';
  if (/(horario|direccion|donde estan|donde queda|zona|cubren|info|informacion|abren)/.test(t)) return 'shop_info';

  return 'shop_info';
}
