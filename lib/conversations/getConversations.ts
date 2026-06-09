import { supabase } from "@/lib/supabase/client";

export async function getConversations() {
  const { data, error } = await supabase
    .from("conversations")
    .select("*")
    .eq("user_id", "demo-user")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Get conversations error:", error);
    return [];
  }

  return data;
}