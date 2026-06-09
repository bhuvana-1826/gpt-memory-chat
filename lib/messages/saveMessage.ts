import { supabase } from "@/lib/supabase/client";

type SaveMessageParams = {
  userId: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
};

export async function saveMessage({
  userId,
  conversationId,
  role,
  content,
}: SaveMessageParams) {
  const { data, error } = await supabase.from("messages").insert([
    {
      user_id: userId,
      conversation_id: conversationId,
      role,
      content,
    },
  ]);

  if (error) {
    console.error("Supabase message save error:", error);
    return null;
  }

  return data;
}