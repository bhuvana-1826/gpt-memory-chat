import { openai } from "@/lib/openai/client";

export async function extractMemory(message: string) {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `
You are a memory extraction engine.

Analyze the user's message.

If it contains a lasting personal fact:

{
  "shouldSave": true,
  "category": "Preference",
  "memory": "Likes Telugu horror movies"
}

Otherwise:

{
  "shouldSave": false
}

Return JSON only.
`,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const rawResponse =
      completion.choices[0]?.message?.content || "{}";

    console.log("MEMORY EXTRACTION:", rawResponse);

    return JSON.parse(rawResponse);
  } catch (error) {
    console.error("Memory extraction error:", error);

    return {
      shouldSave: false,
    };
  }
}