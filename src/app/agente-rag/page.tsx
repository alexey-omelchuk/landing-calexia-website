import Header from "@/components/header";
import Footer from "@/components/footer";
import LineaSeparadora from "@/components/linea-separadora";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import YouTubeEmbed from "./components/youtube-embed";

export default function AgenteRAGPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between items-center bg-transparent text-white animate-fade-in overflow-hidden">
      <Header />
      <main className="relative flex-grow flex flex-col items-center justify-center w-full px-4 py-12 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 flex items-center justify-center">
          <div className="w-[450px] h-[450px] bg-gradient-to-r from-cyan-400/10 to-violet-500/10 rounded-full blur-3xl animate-pulse-glow"></div>
        </div>
        <div className="relative z-10 w-full max-w-4xl space-y-16">
          <header className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl text-balance text-glow-white">
              Aquí tienes una Explicación del{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent text-glow">
                Agente RAG
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-300">
              Sigue los pasos a continuación para sacarle el máximo partido.
            </p>
          </header>

          <section id="video" className="space-y-6 scroll-mt-20">
            <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent mb-6 text-glow">
              Paso 1: Mira el Vídeo
            </h2>
             <YouTubeEmbed
                videoId="vQDdevzRSfQ"
                thumbnailUrl="/img/miniatura-rag.png"
                title="Agente RAG Explicación"
              />
          </section>
          
          <section id="booking" className="space-y-6 text-center scroll-mt-20">
             <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent mb-6 text-glow">
               Paso 2: Potencia tus resultados
             </h2>
             <p className="text-lg text-center text-gray-300 max-w-2xl mx-auto mb-8">
               Si quieres que lo implementemos por ti, reserva una llamada gratuita y descubre cómo un Agente RAG puede automatizar tareas, responder al instante y multiplicar tus resultados.
                </p>
            
            <div className="w-full max-w-5xl mx-auto rounded-2xl border border-slate-700 shadow-lg bg-slate-800/60 backdrop-blur-sm p-4">
               <iframe
                src="https://cal.com/calexia/30min?theme=dark"
                className="w-full h-[700px] border-0 rounded-2xl min-h-[600px] md:min-h-[700px]"
                title="Agendar reunión con CalexIA"
                allow="camera; microphone; fullscreen; clipboard-read; clipboard-write;"
              />
            </div>
            <div className="mt-6">
              <Button asChild className="font-bold text-white bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-cyan-500/20">
                <Link href="https://cal.com/calexia/30min" target="_blank" rel="noopener noreferrer">
                  O agenda aquí
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
        </div>
      </main>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LineaSeparadora />
      </div>
      <Footer />
    </div>
  );
}
