"use client";

import { useEffect, useRef, useState } from "react";
import ChatInput from "@/components/chat/ChatInput";
import EmptyChatState from "@/components/chat/EmptyChatState";
import MessageBubble from "@/components/chat/MessageBubble";
import type { ChatMessage } from "@/lib/types/chat";

type SavedMessage = {
  id: string;
  user_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

type Props = {
  conversationId: string | null;
};

export default function ChatWindow({ conversationId }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  async function loadMessageHistory(id: string) {
    setIsHistoryLoading(true);

    try {
      const response = await fetch(
        `/api/messages/all?conversationId=${id}`
      );

      const data: SavedMessage[] = await response.json();

      const formattedMessages: ChatMessage[] = data.map((message) => ({
        id: message.id,
        role: message.role,
        content: message.content,
      }));

      setMessages(formattedMessages);
    } catch (error) {
      console.error("Failed to load message history:", error);
    } finally {
      setIsHistoryLoading(false);
    }
  }

  useEffect(() => {
    if (!conversationId) {
      setMessages([]);
      return;
    }

    loadMessageHistory(conversationId);
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  async function handleSendMessage(content: string) {
    if (!conversationId) return;

    const isNewConversation = messages.length === 0;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: content,
          conversationId,
          isNewConversation,
        }),
      });

      const data = await response.json();

      if (data.generatedTitle) {
        window.dispatchEvent(
          new CustomEvent("conversation-title-updated", {
            detail: {
              conversationId,
              title: data.generatedTitle,
            },
          })
        );
      }

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply || "No response received.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Something went wrong while calling the chat API.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  if (!conversationId) {
    return (
      <div className="flex h-full flex-1 items-center justify-center text-sm text-zinc-500">
        Select or create a conversation.
      </div>
    );
  }

  if (isHistoryLoading) {
    return (
      <div className="flex h-full flex-1 items-center justify-center text-sm text-zinc-500">
        Loading conversation...
      </div>
    );
  }

  return (
    <div className="flex h-full flex-1 flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center px-6">
            <EmptyChatState />
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-10">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-zinc-400">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
}