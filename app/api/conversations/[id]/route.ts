import { NextResponse } from "next/server";
import { deleteConversation } from "@/lib/conversations/deleteConversation";
import { updateConversation } from "@/lib/conversations/updateConversation";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const deleted = await deleteConversation(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Failed to delete conversation" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      deletedId: id,
    });
  } catch (error) {
    console.error("Delete conversation API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while deleting conversation" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    if (!body.title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const updated = await updateConversation(id, body.title);

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update conversation API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while updating conversation" },
      { status: 500 }
    );
  }
}