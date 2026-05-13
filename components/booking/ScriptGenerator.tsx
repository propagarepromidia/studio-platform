"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  MicOff,
  Sparkles,
  Download,
  ChevronDown,
  ChevronUp,
  Loader2,
  FileText,
  CheckCircle2,
} from "lucide-react";

interface ScriptGeneratorProps {
  onScriptGenerated?: (script: string) => void;
  durationMinutes?: number;
}

interface FormData {
  projectName: string;
  people: string;
  style: string;
  niche: string;
  interviewee: string;
  goals: string;
  additionalInfo: string;
}

const STYLES = ["Entrevista", "Solo / Monólogo", "Mesa redonda", "Narrativo", "Educativo", "Debate"];
const NICHES = [
  "Negócios & Empreendedorismo",
  "Saúde & Bem-estar",
  "Tecnologia",
  "Educação",
  "Religião & Espiritualidade",
  "Política & Sociedade",
  "Entretenimento",
  "Esportes",
  "Cultura & Arte",
  "Outro",
];

export function ScriptGenerator({ onScriptGenerated, durationMinutes }: ScriptGeneratorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [script, setScript] = useState("");
  const [error, setError] = useState("");
  const [speechSupported, setSpeechSupported] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  const [form, setForm] = useState<FormData>({
    projectName: "",
    people: "2",
    style: "",
    niche: "",
    interviewee: "",
    goals: "",
    additionalInfo: "",
  });

  useEffect(() => {
    setSpeechSupported(
      typeof window !== "undefined" &&
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ("SpeechRecognition" in window || "webkitSpeechRecognition" in (window as any))
    );
  }, []);

  const toggleRecording = () => {
    if (!speechSupported) return;

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SpeechRecognitionAPI = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) return;

    const recognition = new SpeechRecognitionAPI();
    recognition.lang = "pt-BR";
    recognition.continuous = true;
    recognition.interimResults = true;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      let final = "";
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript + " ";
        }
      }
      if (final) setForm((prev) => ({ ...prev, goals: prev.goals + final }));
    };

    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
  };

  const handleGenerate = async () => {
    if (!form.projectName || !form.goals) {
      setError("Preencha pelo menos o nome do projeto e os objetivos.");
      return;
    }
    setError("");
    setIsGenerating(true);
    setScript("");

    try {
      const res = await fetch("/api/script/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, durationMinutes }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error || "Erro ao gerar roteiro.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value, { stream: true }).split("\n").filter(Boolean);
        for (const line of lines) {
          try {
            const parsed = JSON.parse(line) as { text?: string; done?: boolean; error?: string };
            if (parsed.error) throw new Error(parsed.error);
            if (parsed.text) {
              full += parsed.text;
              setScript(full);
            }
          } catch {
            // incomplete chunk, skip
          }
        }
      }

      onScriptGenerated?.(full);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erro desconhecido.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([script], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roteiro-${form.projectName.replace(/\s+/g, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-950/60 to-[#050505] overflow-hidden">
      {/* Header — clicável para expandir */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-brand-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white">Gerador de Roteiro com IA</h3>
              <span className="px-2 py-0.5 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300 text-[10px] font-bold uppercase tracking-wider">
                Gratuito
              </span>
            </div>
            <p className="text-xs text-white/40 mt-0.5">
              Descreva seu projeto e receba um roteiro profissional em segundos
            </p>
          </div>
        </div>
        <div className="text-white/30 group-hover:text-white/60 transition-colors">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6 space-y-4 border-t border-white/[0.05]">
              <p className="text-sm text-white/50 mt-4">
                Conte sobre seu projeto e a IA da Propagare vai criar um roteiro completo, pronto
                para usar no dia da gravação — de graça.
              </p>

              {/* Nome do projeto */}
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">
                  Nome do projeto / episódio *
                </label>
                <input
                  value={form.projectName}
                  onChange={(e) => setForm((p) => ({ ...p, projectName: e.target.value }))}
                  placeholder="Ex: Empreendendo do Zero — Ep. 01"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Nº de pessoas */}
                <div>
                  <label className="block text-xs font-medium text-white/50 mb-1.5">
                    Nº de pessoas
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={form.people}
                    onChange={(e) => setForm((p) => ({ ...p, people: e.target.value }))}
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-brand-500/50"
                  />
                </div>

                {/* Estilo */}
                <div>
                  <label className="block text-xs font-medium text-white/50 mb-1.5">Estilo</label>
                  <select
                    value={form.style}
                    onChange={(e) => setForm((p) => ({ ...p, style: e.target.value }))}
                    className="w-full bg-[#0a0a0a] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-brand-500/50"
                  >
                    <option value="">Selecione...</option>
                    {STYLES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Nicho */}
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">
                  Nicho / segmento
                </label>
                <select
                  value={form.niche}
                  onChange={(e) => setForm((p) => ({ ...p, niche: e.target.value }))}
                  className="w-full bg-[#0a0a0a] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white/80 focus:outline-none focus:border-brand-500/50"
                >
                  <option value="">Selecione...</option>
                  {NICHES.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              {/* Entrevistado */}
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">
                  Quem será entrevistado?
                </label>
                <input
                  value={form.interviewee}
                  onChange={(e) => setForm((p) => ({ ...p, interviewee: e.target.value }))}
                  placeholder="Nome, profissão ou 'Sem entrevistado'"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
                />
              </div>

              {/* Objetivos — com suporte a voz */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-white/50">
                    Objetivo e tema do episódio *
                  </label>
                  {speechSupported && (
                    <button
                      type="button"
                      onClick={toggleRecording}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all ${
                        isRecording
                          ? "bg-red-500/20 border border-red-500/40 text-red-400 animate-pulse"
                          : "bg-white/[0.04] border border-white/[0.08] text-white/40 hover:text-white/70"
                      }`}
                    >
                      {isRecording ? (
                        <>
                          <MicOff className="w-3 h-3" /> Parar
                        </>
                      ) : (
                        <>
                          <Mic className="w-3 h-3" /> Falar
                        </>
                      )}
                    </button>
                  )}
                </div>
                <textarea
                  value={form.goals}
                  onChange={(e) => setForm((p) => ({ ...p, goals: e.target.value }))}
                  rows={4}
                  placeholder={
                    speechSupported
                      ? 'Clique em "Falar" e conte sobre seu projeto, ou escreva aqui...'
                      : "Descreva o objetivo do episódio, o que você quer transmitir, quem é o público..."
                  }
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-brand-500/50 resize-none"
                />
                {isRecording && (
                  <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    Gravando... fale sobre seu projeto
                  </p>
                )}
              </div>

              {/* Info adicional */}
              <div>
                <label className="block text-xs font-medium text-white/50 mb-1.5">
                  Informações extras (opcional)
                </label>
                <textarea
                  value={form.additionalInfo}
                  onChange={(e) => setForm((p) => ({ ...p, additionalInfo: e.target.value }))}
                  rows={2}
                  placeholder="Patrocinadores, avisos específicos, tom desejado..."
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white/80 placeholder:text-white/20 focus:outline-none focus:border-brand-500/50 resize-none"
                />
              </div>

              {error && (
                <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              {/* Botão gerar */}
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Gerando roteiro com IA...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Gerar Roteiro Grátis
                  </>
                )}
              </button>

              {/* Script gerado */}
              <AnimatePresence>
                {script && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-xl border border-brand-500/30 bg-brand-950/40 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05]">
                      <div className="flex items-center gap-2 text-sm font-medium text-white">
                        <CheckCircle2 className="w-4 h-4 text-brand-400" />
                        Roteiro gerado com sucesso!
                      </div>
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600/20 border border-brand-500/30 text-brand-300 text-xs font-medium hover:bg-brand-600/30 transition-all"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Baixar .txt
                      </button>
                    </div>
                    <div className="p-4 max-h-72 overflow-y-auto">
                      <pre className="text-xs text-white/60 whitespace-pre-wrap leading-relaxed font-sans">
                        {script}
                      </pre>
                    </div>
                    <div className="px-4 py-3 border-t border-white/[0.05] flex items-center gap-2 text-xs text-white/30">
                      <FileText className="w-3.5 h-3.5" />
                      O roteiro foi salvo e será incluído na sua reserva
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
