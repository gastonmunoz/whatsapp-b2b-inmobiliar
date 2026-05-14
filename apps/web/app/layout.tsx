import './globals.css';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'InmobiliAR — Bot WhatsApp para inmobiliarias AMBA',
  description: 'Califica leads, agenda visitas, explica garantia y hace follow-up post-visita. Bot WhatsApp B2B para inmobiliarias chicas y medianas de AMBA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
