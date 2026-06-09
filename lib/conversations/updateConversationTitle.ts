import { supabase } from "@/lib/supabase/client";

export async function updateConversationTitle(
  conversationId: string,
  title: string
) {
  const { data, error } = await supabase
    .from("conversations")
    .update({ title })
    .eq("id", conversationId)
    .select()
    .single();

  if (error) {
    console.error("Update conversation title error:", error);
    return null;
  }

  return data;
}