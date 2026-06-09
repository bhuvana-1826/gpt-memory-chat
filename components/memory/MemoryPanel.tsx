"use client";

import { useEffect, useState } from "react";
import { Search, Trash2 } from "lucide-react";

type Memory = {
  id: string;
  user_id: string;
  category: string;
  content: string;
  created_at: string;
};

const categories = [
  "Goal",
  "Preference",
  "Work Interest",
  "Personal Context",
];

export default function MemoryPanel() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchMemories() {
    try {
      const response = await fetch("/api/memory/all");
      const data = await response.json();
      setMemories(data);
    } catch (error) {
      console.error("Failed to fetch memories:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(memoryId: string) {
    setDeletingId(memoryId);

    try {
      const response = await fetch(`/api/memory/${memoryId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete memory");
      }

      setMemories((prev) =>
        prev.filter((memory) => memory.id !== memoryId)
      );
    } catch (error) {
      console.error("Failed to delete memory:", error);
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    fetchMemories();
  }, []);

  const filteredMemories = memories.filter((memory) =>
    memory.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="hidden w-80 overflow-y-auto border-l border-white/10 bg-[#111827] p-4 xl:block">
      <h2 className="text-sm font-semibold text-white">Saved Memory</h2>

      <p className="mt-1 text-xs text-zinc-500">
        Facts remembered from conversations.
      </p>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
        <Search className="h-4 w-4 text-zinc-500" />
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search memories..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
        />
      </div>

      <div className="mt-5 space-y-6">
        {isLoading && (
          <p className="text-xs text-zinc-500">Loading memories...</p>
        )}

        {!isLoading &&
          categories.map((category) => {
            const categoryMemories = filteredMemories.filter(
              (memory) =>
                memory.category.toLowerCase() ===
                category.toLowerCase()
            );

            if (categoryMemories.length === 0) return null;

            return (
              <section key={category}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-indigo-400">
                  {category}
                </h3>

                <div className="space-y-2">
                  {categoryMemories.map((memory) => (
                    <div
                      key={memory.id}
                      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm leading-5 text-zinc-200">
                          {memory.content}
                        </p>

                        <button
                          type="button"
                          onClick={() => handleDelete(memory.id)}
                          disabled={deletingId === memory.id}
                          className="rounded-lg p-1 text-zinc-500 opacity-0 transition hover:bg-white/10 hover:text-red-400 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label="Delete memory"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

        {!isLoading && filteredMemories.length === 0 && (
          <p className="text-xs text-zinc-500">
            No matching memories found.
          </p>
        )}
      </div>
    </aside>
  );
}