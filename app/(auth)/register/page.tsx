"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

const LOGO = "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/LOGO-PROPAGARE-nova-horizontal-branca-png-scaled.png";

const schema = z.object({
  name: z.string().min(3, "Nome obrigatório"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().optional(),
  password: z.string().min(8, "Mínimo 8 caracteres"),
});
type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) { setError(json.error ?? "Erro ao criar conta."); setLoading(false); return; }
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-studio-darker flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="glass-strong border border-white/[0.08] rounded-3xl p-8">
          <Link href="/" className="inline-block mb-8">
            <Image src={LOGO} alt="Propagare PRO Mídia" width={160} height={44} className="h-9 w-auto" />
          </Link>

          <h1 className="text-2xl font-bold text-white mb-1">Criar sua conta</h1>
          <p className="text-white/40 text-sm mb-8">Cadastre-se para reservar seu horário no estúdio.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {[
              { name: "name" as const, label: "Nome completo", placeholder: "Seu nome", type: "text" },
              { name: "email" as const, label: "E-mail", placeholder: "seu@email.com", type: "email" },
              { name: "phone" as const, label: "Telefone / WhatsApp (opcional)", placeholder: "(43) 99999-9999", type: "tel" },
              { name: "password" as const, label: "Senha", placeholder: "••••••••", type: "password" },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs text-white/40 mb-1.5 font-medium">{f.label}</label>
                <input {...register(f.name)} type={f.type} placeholder={f.placeholder}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50 transition-all" />
                {errors[f.name] && <p className="text-xs text-red-400 mt-1">{errors[f.name]?.message}</p>}
              </div>
            ))}

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">{error}</div>
            )}

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow disabled:opacity-60 mt-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>Criar conta</span><ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-sm text-white/30 mt-6">
            Já tem conta?{" "}
            <Link href="/login" className="text-brand-400 hover:text-brand-300 transition-colors font-medium">Entrar</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
