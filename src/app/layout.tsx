import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import ParticleField from '@/components/particle-field';

export const metadata: Metadata = {
  title: 'CalexIA - Agente RAG',
  description: 'CalexIA - Agente RAG',
  icons: {
    icon: '/img/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700;900&display=swap" rel="stylesheet" />
        <link rel="icon" href="/img/favicon.ico" sizes="any" />
      </head>
      <body className={cn("font-body antialiased", "bg-background")}>
        <div className="absolute inset-0 -z-20 h-full w-full bg-gradient-to-br from-navy-900 via-slate-800 to-background"></div>
        <div className="absolute inset-0 -z-10 opacity-30 grid-pattern"></div>
        <ParticleField />
        <div className="relative z-10 min-h-screen w-full">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
