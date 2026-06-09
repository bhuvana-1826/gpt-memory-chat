import { Brain, MessageSquare, Sparkles } from "lucide-react";

export default function EmptyChatState() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
        <Brain className="h-7 w-7 text-indigo-400" />
      </div>

      <h2 className="text-3xl font-semibold tracking-tight">
        GPT Memory Chat
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
        A conversation continuity system that remembers user preferences,
        goals, and context across chats.
      </p>

      <div className="mt-8 grid w-full gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left">
          <MessageSquare className="mb-3 h-5 w-5 text-indigo-400" />
          <p className="text-sm font-medium">Chat naturally</p>
          <p className="mt-1 text-xs text-zinc-500">
            Ask questions and continue conversations.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left">
          <Brain className="mb-3 h-5 w-5 text-indigo-400" />
          <p className="text-sm font-medium">Save memory</p>
          <p className="mt-1 text-xs text-zinc-500">
            Extract useful facts from user messages.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left">
          <Sparkles className="mb-3 h-5 w-5 text-indigo-400" />
          <p className="text-sm font-medium">Use context</p>
          <p className="mt-1 text-xs text-zinc-500">
            Personalize future AI responses.
          </p>
        </div>
      </div>
    </div>
  );
}