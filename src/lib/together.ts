const TOGETHER_API_URL = "https://api.together.xyz/v1/chat/completions";
const MODEL = "meta-llama/Llama-4-Maverick-17B-128E-Instruct-FP8";

export interface TogetherMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function callTogether(
  messages: TogetherMessage[],
  options?: { temperature?: number; max_tokens?: number }
): Promise<string> {
  const response = await fetch(TOGETHER_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.TOGETHER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: options?.max_tokens ?? 1024,
      temperature: options?.temperature ?? 0.7,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Together AI error: ${error}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "";
}

