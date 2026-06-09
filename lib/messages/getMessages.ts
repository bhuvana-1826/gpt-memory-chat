import { supabase } from "@/lib/supabase/client";

export async function getMessages(userId: string, conversationId: string) {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("user_id", userId)
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Supabase message fetch error:", error);
    return [];
  }

  return data;
}