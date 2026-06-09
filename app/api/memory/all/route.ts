import { NextResponse } from "next/server";
import { getMemories } from "@/lib/memory/getMemories";

export async function GET() {
  try {
    const memories = await getMemories("demo-user");

    return NextResponse.json(memories);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch memories" },
      { status: 500 }
    );
  }
}