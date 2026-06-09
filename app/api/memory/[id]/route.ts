import { NextResponse } from "next/server";
import { deleteMemory } from "@/lib/memory/deleteMemory";

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const deleted = await deleteMemory(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Failed to delete memory" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      deletedId: id,
    });
  } catch (error) {
    console.error("Delete memory API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while deleting memory" },
      { status: 500 }
    );
  }
}