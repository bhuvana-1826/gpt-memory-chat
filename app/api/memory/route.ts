import { NextResponse } from "next/server";
import { saveMemory } from "@/lib/memory/saveMemory";

function categorizeMemory(content: string) {
  const text = content.toLowerCase();

  if (
    text.includes("favorite") ||
    text.includes("like") ||
    text.includes("love")
  ) {
    return "Preference";
  }

  if (
    text.includes("goal") ||
    text.includes("want to become") ||
    text.includes("aspire")
  ) {
    return "Goal";
  }

  if (
    text.includes("ai") ||
    text.includes("machine learning") ||
    text.includes("product")
  ) {
    return "Work Interest";
  }

  return "Personal Context";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = await saveMemory({
      userId: "demo-user",
      category: categorizeMemory(body.content),
      content: body.content,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save memory" },
      { status: 500 }
    );
  }
}