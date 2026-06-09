import { supabase } from "@/lib/supabase/client";

export async function updateConversation(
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
    console.error("Update conversation error:", error);
    return null;
  }

  return data;
}