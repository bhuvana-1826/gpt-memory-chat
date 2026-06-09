import { updateConversationTitle } from "@/lib/conversations/updateConversationTitle";
import { extractMemory } from "@/lib/memory/extractMemory";
import { getMemories } from "@/lib/memory/getMemories";
import { saveMemory } from "@/lib/memory/saveMemory";
import { saveMessage } from "@/lib/messages/saveMessage";
import { NextResponse } from "next/server";
import { openai } from "@/lib/openai/client";

async function generateConversationTitle(message: string) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "Create a short chat title from the user's message. Use 3 to 5 words. No quotes. No punctuation at the end.",
      },
      {
        role: "user",
        content: message,
      },
    ],
  });

  return completion.choices[0]?.message?.content?.trim() || "New Chat";
}

export async function POST(req: Request) {
  try {
    const { message, conversationId, isNewConversation } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (!conversationId) {
      return NextResponse.json(
        { error: "Conversation ID is required" },
        { status: 400 }
      );
    }

    let generatedTitle: string | null = null;

    if (isNewConversation) {
      generatedTitle = await generateConversationTitle(message);
      await updateConversationTitle(conversationId, generatedTitle);
    }

    await saveMessage({
      userId: "demo-user",
      conversationId,
      role: "user",
      content: message,
    });

    const extractedMemory = await extractMemory(message);

    if (extractedMemory?.shouldSave && extractedMemory.memory) {
      await saveMemory({
        userId: "demo-user",
        category: extractedMemory.category || "Personal Context",
        content: extractedMemory.memory,
      });
    }

    const memories = await getMemories("demo-user");

    const memoryContext = memories
      .map((memory) => `- ${memory.content}`)
      .join("\n");

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are GPT Memory Chat, an AI assistant with conversation memory.

Here is known memory about the user:

${memoryContext || "No saved memory yet."}

Use this memory naturally when relevant.
Do not mention memory unless useful.
`,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply =
      completion.choices[0]?.message?.content ||
      "I could not generate a response.";

    await saveMessage({
      userId: "demo-user",
      conversationId,
      role: "assistant",
      content: reply,
    });

    return NextResponse.json({
      reply,
      generatedTitle,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating the AI response." },
      { status: 500 }
    );
  }
}