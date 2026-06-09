import { supabase } from "@/lib/supabase/client";

export async function deleteMemory(memoryId: string) {
  const { error } = await supabase
    .from("memories")
    .delete()
    .eq("id", memoryId);

  if (error) {
    console.error("Supabase memory delete error:", error);
    return false;
  }

  return true;
}