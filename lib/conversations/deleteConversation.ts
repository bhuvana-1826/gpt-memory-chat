import { supabase } from "@/lib/supabase/client";

export async function deleteConversation(conversationId: string) {
  const { error } = await supabase
    .from("conversations")
    .delete()
    .eq("id", conversationId);

  if (error) {
    console.error("Delete conversation error:", error);
    return false;
  }

  return true;
}