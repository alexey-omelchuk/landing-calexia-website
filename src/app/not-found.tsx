"use client";


import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  useEffect(() => {
    console.error("404 Error: User attempted to access a non-existent route");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-background to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-violet-500/20 rounded-full blur-3xl animate-pulse-glow"></div>
      </div>

      <div className="text-center relative z-10 max-w-md mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-cyan-400 via-violet-500 to-emerald-400 bg-clip-text text-transparent mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Página no encontrada
          </h2>
          <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
            Pero no te preocupes, volvamos al inicio.
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            onClick={() => window.location.href = '/'}
            size="lg" 
            className="bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 text-white px-8 py-3 text-lg border-0 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 w-full"
          >
            <Home className="mr-2 h-5 w-5" />
            Volver al inicio
          </Button>
          
          <Button 
            onClick={() => window.history.back()}
            variant="outline" 
            size="lg" 
            className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 backdrop-blur-sm px-8 py-3 text-lg hover:scale-105 transition-all duration-300 w-full"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Página anterior
          </Button>
        </div>

        <div className="mt-12 p-6 bg-background/40 backdrop-blur-md border border-border/50 rounded-2xl">
          <p className="text-sm text-foreground/60">
            ¿Necesitas ayuda? Contáctanos en{" "}
            <span className="text-cyan-400 font-medium">info@calexia.es</span>
          </p>
        </div>
      </div>
    </div>
  );
}
