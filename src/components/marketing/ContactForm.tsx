"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useState } from "react";

const contactSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  empresa: z.string().min(2, "La institución debe tener al menos 2 caracteres"),
  email: z.string().email("Ingresá un email válido"),
  telefono: z.string().optional(),
  tipoInstitucion: z.string().min(1, "Seleccioná un tipo de institución"),
  mensaje: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const tiposInstitucion = [
  { value: "laboratorio", label: "Laboratorio clínico" },
  { value: "hospital", label: "Hospital / Clínica" },
  { value: "red-diagnostico", label: "Red de diagnóstico" },
  { value: "centro-salud", label: "Centro de salud" },
  { value: "operador-logistico", label: "Operador logístico sanitario" },
  { value: "farmaceutica", label: "Farmacéutica / Distribuidora" },
  { value: "otro", label: "Otro" },
];

interface ContactFormProps {
  defaultMessage?: string;
}

export const ContactForm = ({ defaultMessage }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      mensaje: defaultMessage || "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    // Simulamos el envío del formulario
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Form submitted:", data);

    toast.success("¡Gracias por contactarnos!", {
      description: "Te responderemos a la brevedad.",
    });

    reset();
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Nombre */}
        <div className="space-y-2">
          <Label htmlFor="nombre">
            Nombre completo <span className="text-destructive">*</span>
          </Label>
          <Input
            id="nombre"
            placeholder="Tu nombre"
            {...register("nombre")}
            aria-invalid={errors.nombre ? "true" : "false"}
          />
          {errors.nombre && (
            <p className="text-sm text-destructive">{errors.nombre.message}</p>
          )}
        </div>

        {/* Empresa/Institución */}
        <div className="space-y-2">
          <Label htmlFor="empresa">
            Institución <span className="text-destructive">*</span>
          </Label>
          <Input
            id="empresa"
            placeholder="Nombre de la institución"
            {...register("empresa")}
            aria-invalid={errors.empresa ? "true" : "false"}
          />
          {errors.empresa && (
            <p className="text-sm text-destructive">{errors.empresa.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="tu@institucion.com"
            {...register("email")}
            aria-invalid={errors.email ? "true" : "false"}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        {/* Teléfono */}
        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono (opcional)</Label>
          <Input
            id="telefono"
            type="tel"
            placeholder="+54 11 1234-5678"
            {...register("telefono")}
          />
        </div>
      </div>

      {/* Tipo de institución */}
      <div className="space-y-2">
        <Label htmlFor="tipoInstitucion">
          Tipo de institución <span className="text-destructive">*</span>
        </Label>
        <Select onValueChange={(value) => setValue("tipoInstitucion", value)}>
          <SelectTrigger
            id="tipoInstitucion"
            aria-invalid={errors.tipoInstitucion ? "true" : "false"}
          >
            <SelectValue placeholder="Seleccioná un tipo" />
          </SelectTrigger>
          <SelectContent>
            {tiposInstitucion.map((tipo) => (
              <SelectItem key={tipo.value} value={tipo.value}>
                {tipo.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.tipoInstitucion && (
          <p className="text-sm text-destructive">
            {errors.tipoInstitucion.message}
          </p>
        )}
      </div>

      {/* Mensaje */}
      <div className="space-y-2">
        <Label htmlFor="mensaje">
          Mensaje <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="mensaje"
          placeholder="Contanos sobre tu operación actual, tipos de envíos, sedes involucradas..."
          rows={5}
          {...register("mensaje")}
          aria-invalid={errors.mensaje ? "true" : "false"}
        />
        {errors.mensaje && (
          <p className="text-sm text-destructive">{errors.mensaje.message}</p>
        )}
      </div>

      {/* Submit */}
      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          "Enviar mensaje"
        )}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Al enviar este formulario, aceptás nuestra{" "}
        <a href="/privacidad" className="underline hover:text-foreground">
          política de privacidad
        </a>
        .
      </p>
    </form>
  );
};
