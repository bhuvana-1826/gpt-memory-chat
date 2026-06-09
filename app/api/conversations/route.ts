import { NextResponse } from "next/server";
import { createConversation } from "@/lib/conversations/createConversation";
import { getConversations } from "@/lib/conversations/getConversations";

export async function GET() {
  try {
    const conversations = await getConversations();
    return NextResponse.json(conversations);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch conversations" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const conversation = await createConversation(
      body.title || "New Chat"
    );

    return NextResponse.json(conversation);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create conversation" },
      { status: 500 }
    );
  }
}