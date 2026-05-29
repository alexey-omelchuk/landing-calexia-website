"use client";

import React from 'react';
import FormAgenteRAGComponent from './components/form-agente-rag';
import CalexiaLogo from '@/components/calexia-logo';
import RoadmapAndFaq from './components/roadmap-and-faq';
import LineaSeparadora from '@/components/linea-separadora';
import Footer from '@/components/footer';

export default function FormAgenteRAG() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-transparent text-white animate-fade-in overflow-hidden">
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="flex justify-center">
          <CalexiaLogo />
        </div>
      </header>
      
      <main className="relative flex-grow flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 flex items-center justify-center">
          <div className="w-[450px] h-[450px] bg-gradient-to-r from-cyan-400/10 to-violet-500/10 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>

        <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white sm:text-5xl text-balance text-glow-white">
              Accede al Vídeo del{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent text-glow">
                Agente RAG
              </span>
            </h1>
            <p className="text-lg text-slate-300">
              Completa el formulario para desbloquear la estrategia que está revolucionando la captación de clientes.
            </p>
          </div>

          <div className="w-full">
            <FormAgenteRAGComponent />
          </div>
        </div>
      </main>

      <section className="w-full max-w-5xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <RoadmapAndFaq />
      </section>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LineaSeparadora />
      </div>
      <Footer />
    </div>
  );
}
