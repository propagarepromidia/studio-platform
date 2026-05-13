import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export const maxDuration = 300;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      projectName,
      people,
      style,
      niche,
      interviewee,
      durationMinutes,
      goals,
      additionalInfo,
    } = body;

    if (!projectName || !goals) {
      return new Response(
        JSON.stringify({ error: "Campos obrigatórios ausentes." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const prompt = `Você é um especialista em produção de podcasts e roteirista profissional.
Crie um roteiro completo e detalhado para o seguinte projeto de podcast/gravação:

**Projeto:** ${projectName}
**Duração da gravação:** ${durationMinutes ? `${durationMinutes} minutos` : "não informado"}
**Número de pessoas:** ${people || "não informado"}
**Estilo:** ${style || "não informado"}
**Nicho/Segmento:** ${niche || "não informado"}
**Entrevistado(s):** ${interviewee || "não informado"}
**Objetivos:** ${goals}
${additionalInfo ? `**Informações adicionais:** ${additionalInfo}` : ""}

Crie um roteiro profissional e completo com:

1. **TÍTULO DO EPISÓDIO** — Um título atraente e chamativo
2. **SINOPSE** — Resumo de 2-3 linhas do episódio
3. **PRÉ-GRAVAÇÃO** — Checklist técnico para o dia da gravação
4. **ABERTURA** (2-3 minutos) — Texto exato de abertura para o apresentador
5. **BLOCO 1 — INTRODUÇÃO** — Apresentação dos participantes e contexto
6. **BLOCO 2 — CONTEÚDO PRINCIPAL** — Perguntas e tópicos centrais com transições naturais
7. **BLOCO 3 — APROFUNDAMENTO** — Questões mais profundas, casos práticos, exemplos
8. **BLOCO 4 — ENCERRAMENTO** — Call-to-action, onde encontrar o entrevistado
9. **ENCERRAMENTO FINAL** — Texto exato de encerramento
10. **DICAS DO DIRETOR** — Orientações para uma gravação de sucesso

Use linguagem brasileira natural e profissional. Escreva os textos de abertura e encerramento no estilo falado, prontos para serem lidos em frente ao microfone. Inclua indicações de tempo para cada bloco.`;

    // Streaming SSE response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const anthropicStream = client.messages.stream({
            model: "claude-opus-4-7",
            max_tokens: 4000,
            messages: [{ role: "user", content: prompt }],
          });

          for await (const event of anthropicStream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              const chunk = JSON.stringify({ text: event.delta.text }) + "\n";
              controller.enqueue(encoder.encode(chunk));
            }
          }

          controller.enqueue(encoder.encode(JSON.stringify({ done: true }) + "\n"));
          controller.close();
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : "Erro interno";
          controller.enqueue(encoder.encode(JSON.stringify({ error: msg }) + "\n"));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "application/x-ndjson",
        "Cache-Control": "no-cache",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Erro interno";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
