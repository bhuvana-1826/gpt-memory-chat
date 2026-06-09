"use client";

import { useState } from "react";

type Props = {
  onSendMessage: (message: string) => void;
};

export default function ChatInput({ onSendMessage }: Props) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = value.trim();
    if (!trimmed) return;

    onSendMessage(trimmed);
    setValue("");
  }

  return (
    <div className="border-t border-white/10 bg-[#0B0F19] p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
      >
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Message GPT Memory Chat..."
          className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
        />

        <button
          type="submit"
          className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
        >
          Send
        </button>
      </form>

      <p className="mt-2 text-center text-xs text-zinc-600">
        AI responses may include retrieved memory context.
      </p>
    </div>
  );
}