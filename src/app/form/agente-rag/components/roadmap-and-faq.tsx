"use client";

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const roadmapSteps = [
  {
    step: 1,
    title: "Vídeo Explicativo del agente RAG",
    description: "Un vídeo claro y directo donde descubrirás qué es un Agente RAG, cómo funciona y por qué está revolucionando la forma en que las empresas integran la inteligencia artificial en sus procesos. Te mostramos cómo esta tecnología combina IA y recuperación de información para ofrecer respuestas precisas, actualizadas y totalmente adaptadas a tu negocio.",
  },
  {
    step: 2,
    title: "El Paso a Paso Exacto",
    description: "Te explicamos, de forma general y comprensible, cómo se puede integrar un Agente RAG en entornos automatizados como n8n. Verás los pasos clave del proceso y cómo esta tecnología puede adaptarse fácilmente a la estructura y necesidades de tu empresa.",
  },
  {
    step: 3,
    title: "Ejemplos Reales de Aplicación",
    description: "Descubrirás ejemplos reales y automatizaciones que ya he implementado, donde aplico medidas de seguridad para garantizar la protección de la información y el correcto funcionamiento del sistema.",
  },
];

const faqs = [
  {
    question: "¿Qué es un Agente RAG?",
    answer: "Un Agente RAG (Retrieval-Augmented Generation) es una inteligencia artificial avanzada que combina la búsqueda en bases de datos con la generación de texto. A diferencia de los chatbots tradicionales, entiende el contexto, accede a información actualizada y ofrece respuestas precisas y adaptadas a las necesidades de tu negocio.",
  },
  {
    question: "¿Necesito conocimientos técnicos para implementarlo?",
    answer: "En el vídeo te explicamos la estrategia a nivel conceptual. Si bien la implementación final requiere cierto conocimiento técnico, nuestro objetivo es que entiendas el 'qué' y el 'porqué'. Si decides que lo implementemos por ti, nuestro equipo se encarga de toda la parte técnica.",
  },
  {
    question: "¿En cuánto tiempo veré resultados?",
    answer: "Los resultados varían según tu sector y público objetivo, pero muchos de nuestros clientes empiezan a ver un flujo constante de reuniones cualificadas en las primeras 2-4 semanas tras la implementación completa del sistema.",
  },
  // {
  //   question: "¿Es muy caro este sistema?",
  //   answer: "El coste de implementación es significativamente menor que contratar a un comercial o una agencia de marketing tradicional. Lo vemos como una inversión en un activo digital que trabaja para ti 24/7, con un ROI que se hace evidente muy rápidamente.",
  // },
];

export default function RoadmapAndFaq() {
  return (
    <div className="space-y-24">
      {/* Roadmap Section */}
      <div className="space-y-12">
        <h2 className="text-3xl font-bold text-center text-white sm:text-4xl text-balance text-glow-white">
          Qué encontrarás en el <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent text-glow">Vídeo</span>
        </h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-6 top-0 h-full w-0.5 bg-slate-700" aria-hidden="true"></div>
          <div className="space-y-16">
            {roadmapSteps.map((item) => (
              <div key={item.step} className="relative flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 border-2 border-cyan-400 flex items-center justify-center text-2xl font-bold text-cyan-400 leading-none transition-all duration-300 ease-in-out transform group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-400/30">
                  <span className="pt-1">{item.step}</span>
                </div>
                <div className="pt-1.5">
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-slate-400 mt-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="space-y-12">
        <h2 className="text-3xl font-bold text-center text-white sm:text-4xl text-balance text-glow-white">
          Preguntas <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent text-glow">Frecuentes</span>
        </h2>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index + 1}`}
                className="rounded-xl border border-slate-700 bg-slate-800/50 p-2 backdrop-blur-sm shadow-lg transition-all duration-300 hover:border-cyan-400/50 hover:shadow-cyan-400/10"
              >
                <AccordionTrigger className="w-full text-left text-lg font-semibold text-white p-4 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="p-4 pt-0">
                  <p className="text-slate-300">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
