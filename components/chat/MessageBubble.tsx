import type { ChatMessage } from "@/lib/types/chat";

type Props = {
  message: ChatMessage;
};

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`w-full flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-5 py-4 text-sm leading-7 shadow-sm ${
          isUser
            ? "bg-indigo-500 text-white"
            : "border border-white/10 bg-white/[0.04] text-zinc-200"
        }`}
      >
        <div className="whitespace-pre-wrap">{message.content}</div>
      </div>
    </div>
  );
}