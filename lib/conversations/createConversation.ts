import { supabase } from "@/lib/supabase/client";

export async function createConversation(title: string) {
  const { data, error } = await supabase
    .from("conversations")
    .insert([
      {
        user_id: "demo-user",
        title,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Create conversation error:", error);
    return null;
  }

  return data;
}