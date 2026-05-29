"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio."),
  lastName: z.string().min(1, "El apellido es obligatorio."),
  email: z.string().email("Por favor, introduce un email válido."),
  companyUrl: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function FormAgenteRAG() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      lastName: "",
      email: "",
      companyUrl: "",
    },
  });

  const onSubmit = async (values: FormData) => {
    setIsSubmitting(true);
    
    let finalCompanyUrl = values.companyUrl;
    if (finalCompanyUrl && !/^https?:\/\//i.test(finalCompanyUrl)) {
      finalCompanyUrl = `https://` + finalCompanyUrl;
    }

    const submissionData = {
      id: "agente-rag",
      name: values.name,
      lastName: values.lastName,
      email: values.email,
      companyUrl: finalCompanyUrl || '',
    };
    
    console.log('Enviando datos:', submissionData);

    try {
      const response = await fetch('https://backend.calexia.es/api/form/agente-rag', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Hubo un problema al enviar el formulario.' }));
        throw new Error(errorData.message || 'Hubo un problema al enviar el formulario.');
      }
      
      const responseData = await response.json();
      console.log('Respuesta del servidor:', responseData);


      setIsSubmitted(true);
      toast({
        variant: "success",
        title: "¡Formulario enviado!",
        description: "Redirigiendo al vídeo...",
      });
      
      setTimeout(() => {
        router.push("/agente-rag");
      }, 700);

    } catch (error) {
      console.error("Error completo:", error);
      toast({
        variant: "destructive",
        title: "Error al enviar",
        description: (error as Error).message || "No se pudo enviar el formulario. Por favor, inténtalo de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={cn("transition-all duration-700 ease-in-out", isSubmitted ? "animate-fade-out" : "animate-fade-in")}
    >
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 sm:p-8 backdrop-blur-sm shadow-2xl shadow-cyan-500/10 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-cyan-400/20">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Nombre</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu nombre" {...field} className="bg-slate-900/80 border-slate-700 transition-shadow duration-300 hover:ring-2 hover:ring-cyan-500/50 focus:ring-cyan-500" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-300">Apellido</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu apellido" {...field} className="bg-slate-900/80 border-slate-700 transition-shadow duration-300 hover:ring-2 hover:ring-cyan-500/50 focus:ring-cyan-500" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-300">Email</FormLabel>
                  <FormControl>
                    <Input placeholder="nombre@tuempresa.com" {...field} className="bg-slate-900/80 border-slate-700 transition-shadow duration-300 hover:ring-2 hover:ring-cyan-500/50 focus:ring-cyan-500" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="companyUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-300">URL de la empresa (Opcional)</FormLabel>
                  <FormControl>
                    <Input placeholder="tuempresa.com" {...field} className="bg-slate-900/80 border-slate-700 transition-shadow duration-300 hover:ring-2 hover:ring-cyan-500/50 focus:ring-cyan-500" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full font-bold text-white bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-500 hover:to-violet-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-cyan-500/20"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Acceder al vídeo"
              )}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
