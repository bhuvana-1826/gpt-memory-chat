import { supabase } from "@/lib/supabase/client";

type SaveMemoryParams = {
  userId: string;
  category: string;
  content: string;
};

export async function saveMemory({
  userId,
  category,
  content,
}: SaveMemoryParams) {
  const { data, error } = await supabase.from("memories").insert([
    {
      user_id: userId,
      category,
      content,
    },
  ]);

  if (error) {
    console.error("Supabase memory save error:", error);
    return null;
  }

  return data;
}