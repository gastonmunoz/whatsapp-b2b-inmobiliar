export interface Empleado {
  id: string;
  nombre: string;
  rol: 'duena' | 'agente' | 'admin';
  zonas?: string[];
}

export interface Producto {
  id: string;
  nombre: string;
  tipo: 'alquiler' | 'venta';
  precio: number;
  descripcion: string;
}

export interface Tenant {
  id: string;
  nombre: string;
  zona: string;
  direccion: string;
  telefono: string;
  horarios: string;
  empleados: Empleado[];
  productos: Producto[];
  politicaSenya: string;
  formasDePago: string;
  zonasCubiertas: string[];
  costoEnvio: string;
}

export const DEMO_TENANT: Tenant = {
  id: 'caballito-norte',
  nombre: 'Inmobiliaria Caballito Norte',
  zona: 'Caballito y Villa Crespo, CABA',
  direccion: 'Av. Acoyte 480, Caballito, CABA',
  telefono: '+5491148822121',
  horarios: 'Lun a Vie 09:00-19:00, Sab 10:00-14:00',
  empleados: [
    { id: 'mariana', nombre: 'Mariana', rol: 'duena', zonas: ['Caballito', 'Almagro', 'Boedo'] },
    { id: 'lucas', nombre: 'Lucas', rol: 'agente', zonas: ['Caballito', 'Villa Crespo', 'Almagro'] },
    { id: 'carolina', nombre: 'Carolina', rol: 'agente', zonas: ['Boedo', 'Parque Chacabuco', 'Flores'] },
    { id: 'martin', nombre: 'Martin', rol: 'agente', zonas: ['Villa Crespo', 'Palermo', 'Colegiales'] },
  ],
  productos: [
    { id: 'olleros-2400', nombre: 'Olleros 2400 · 3 amb 78m² + balcon', tipo: 'alquiler', precio: 750000, descripcion: '3 ambientes en Villa Urquiza, 78m² con balcon, cocina integrada, baulera. Expensas ARS 180.000. Acepta mascotas chicas. Disponible 1° junio.' },
    { id: 'rivadavia-5100', nombre: 'Rivadavia 5100 · 2 amb 52m² al frente', tipo: 'alquiler', precio: 480000, descripcion: '2 ambientes al frente, Caballito, 52m², luminoso, cocina separada. Expensas ARS 95.000. No mascotas. Disponible inmediato.' },
    { id: 'gascon-1200', nombre: 'Gascon 1200 · 1 amb 38m² monoambiente', tipo: 'alquiler', precio: 320000, descripcion: 'Monoambiente Almagro, 38m², muy luminoso, edificio nuevo con amenities. Expensas ARS 70.000. Disponible 15 mayo.' },
    { id: 'mexico-4500', nombre: 'Mexico 4500 · PH 3 amb con patio', tipo: 'alquiler', precio: 690000, descripcion: 'PH al fondo, 3 ambientes 72m² + patio 18m², Boedo. Apto profesional. Expensas bajas ARS 35.000. Acepta perros.' },
    { id: 'corrientes-5500', nombre: 'Corrientes 5500 · 4 amb 110m² con cochera', tipo: 'alquiler', precio: 1100000, descripcion: '4 ambientes Villa Crespo, 110m², 2 banos, cochera fija, baulera. Expensas ARS 260.000. Recien refaccionado.' },
    { id: 'venta-yerbal-2300', nombre: 'Yerbal 2300 · 2 amb venta USD', tipo: 'venta', precio: 145000, descripcion: '2 ambientes 55m² Caballito, USD 145.000 dolares. Apto credito hipotecario UVA. Posibilidad escritura inmediata.' },
    { id: 'venta-rivadavia-4800', nombre: 'Rivadavia 4800 · 3 amb venta USD', tipo: 'venta', precio: 215000, descripcion: '3 amb 80m² + cochera, USD 215.000 dolares. Caballito. Excelente estado. Apto credito hipotecario UVA Banco Nacion/Galicia.' },
    { id: 'venta-mexico-4200', nombre: 'Mexico 4200 · PH venta USD', tipo: 'venta', precio: 178000, descripcion: 'PH al fondo 3 amb + terraza, USD 178.000. Boedo. Apto credito hipotecario. Sin expensas.' },
    { id: 'olleros-2410', nombre: 'Olleros 2410 · 2 amb al frente', tipo: 'alquiler', precio: 550000, descripcion: '2 ambientes Villa Urquiza al frente, 55m², luminoso. Expensas ARS 110.000. Acepta gatos.' },
    { id: 'av-corrientes-5700', nombre: 'Corrientes 5700 · 1 amb apto profesional', tipo: 'alquiler', precio: 380000, descripcion: 'Monoambiente 42m² apto profesional/comercial, Villa Crespo. Expensas ARS 80.000.' },
    { id: 'venta-acoyte-700', nombre: 'Acoyte 700 · 4 amb venta USD', tipo: 'venta', precio: 290000, descripcion: '4 amb 105m² Caballito, USD 290.000. Excelente edificio anos 80, cochera + baulera. Apto credito.' },
    { id: 'cordoba-4900', nombre: 'Cordoba 4900 · 3 amb 75m²', tipo: 'alquiler', precio: 720000, descripcion: '3 ambientes Almagro, 75m², con dependencia, cocina amplia. Expensas ARS 150.000.' },
  ],
  politicaSenya: 'Reserva de visita sin costo. Reserva de la propiedad: 1 mes adelantado + 1 mes deposito + comision (segun ley vigente). Garantia: propietaria CABA/GBA, seguro de caucion (Galicia, Sancor, BBVA) o recibo de sueldo 3x el alquiler.',
  formasDePago: 'Transferencia bancaria, MercadoPago para senas de visita opcional, efectivo para deposito en escribano. Cobros embebidos via MP para senas de reserva.',
  zonasCubiertas: ['Caballito', 'Almagro', 'Boedo', 'Villa Crespo', 'Parque Chacabuco', 'Flores', 'Villa Urquiza', 'Colegiales', 'Palermo'],
  costoEnvio: 'Visitas a propiedad: agente acompana en el lugar, sin costo. Tasacion gratis para propietarios que listen con nosotros.',
};
