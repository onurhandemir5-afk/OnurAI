
import { CreateMLCEngine } from '@mlc-ai/web-llm';

export const MODEL_ID = 'Qwen2-0.5B-Instruct-q4f16_1-MLC';

let engine: Awaited<ReturnType<typeof CreateMLCEngine>> | null = null;

export async function loadAI(
  onProgress?: (progress: number, text: string) => void
) {
  if (engine) return engine;

  engine = await CreateMLCEngine(MODEL_ID, {
    initProgressCallback: (report) => {
      onProgress?.(
        report.progress,
        report.text
      );
    },
  });

  return engine;
}

export async function askAI(prompt: string) {
  const ai = await loadAI();

  const reply = await ai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: 'Sen OnurAI adlı Türkçe konuşan kişisel asistansın. Açık, doğru ve yardımcı cevaplar ver.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 512,
  });

  return reply.choices[0]?.message?.content ?? '';
}
