"use client";

import { useEffect, useState } from "react";
import {
  MessageSquarePlus,
  Trash2,
  Pencil,
  Check,
  X,
} from "lucide-react";

type Conversation = {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
};

type Props = {
  selectedConversationId: string | null;
  onSelectConversation: (id: string | null) => void;
};

export default function Sidebar({
  selectedConversationId,
  onSelectConversation,
}: Props) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  async function loadConversations() {
    const response = await fetch("/api/conversations");
    const data = await response.json();

    setConversations(data);

    if (data.length > 0 && !selectedConversationId) {
      onSelectConversation(data[0].id);
    }
  }

  async function handleNewChat() {
    const response = await fetch("/api/conversations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "New Chat",
      }),
    });

    const newConversation = await response.json();

    setConversations((prev) => [newConversation, ...prev]);
    onSelectConversation(newConversation.id);
  }

  async function handleDeleteConversation(
    conversationId: string,
    event: React.MouseEvent
  ) {
    event.stopPropagation();

    const confirmed = window.confirm(
      "Delete this conversation?"
    );

    if (!confirmed) return;

    const response = await fetch(
      `/api/conversations/${conversationId}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      console.error("Failed to delete conversation");
      return;
    }

    setConversations((prev) => {
      const updated = prev.filter(
        (conversation) => conversation.id !== conversationId
      );

      if (selectedConversationId === conversationId) {
        onSelectConversation(updated[0]?.id ?? null);
      }

      return updated;
    });
  }

  function startEditing(
    conversation: Conversation,
    event: React.MouseEvent
  ) {
    event.stopPropagation();

    setEditingId(conversation.id);
    setEditingTitle(conversation.title);
  }

  function cancelEditing(event: React.MouseEvent) {
    event.stopPropagation();

    setEditingId(null);
    setEditingTitle("");
  }

  async function saveEditedTitle(conversationId: string) {
    const trimmedTitle = editingTitle.trim();

    if (!trimmedTitle) return;

    const response = await fetch(
      `/api/conversations/${conversationId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: trimmedTitle,
        }),
      }
    );

    if (!response.ok) {
      console.error("Failed to update conversation title");
      return;
    }

    const updatedConversation = await response.json();

    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === conversationId
          ? updatedConversation
          : conversation
      )
    );

    setEditingId(null);
    setEditingTitle("");
  }

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    function handleTitleUpdated(event: Event) {
      const customEvent = event as CustomEvent<{
        conversationId: string;
        title: string;
      }>;

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === customEvent.detail.conversationId
            ? {
                ...conversation,
                title: customEvent.detail.title,
              }
            : conversation
        )
      );
    }

    window.addEventListener(
      "conversation-title-updated",
      handleTitleUpdated
    );

    return () => {
      window.removeEventListener(
        "conversation-title-updated",
        handleTitleUpdated
      );
    };
  }, []);

  return (
    <aside className="hidden w-72 border-r border-white/10 bg-[#111827] p-4 md:flex md:flex-col">
      <h1 className="text-lg font-semibold text-white">
        GPT Memory Chat
      </h1>

      <button
        onClick={handleNewChat}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:bg-white/[0.08]"
      >
        <MessageSquarePlus className="h-4 w-4" />
        New Chat
      </button>

      <div className="mt-6 flex-1 overflow-y-auto">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500">
          Conversations
        </p>

        <div className="space-y-2">
          {conversations.map((conversation) => {
            const isActive =
              conversation.id === selectedConversationId;

            const isEditing =
              editingId === conversation.id;

            return (
              <div
                key={conversation.id}
                onClick={() =>
                  !isEditing &&
                  onSelectConversation(conversation.id)
                }
                className={`group flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm ${
                  isActive
                    ? "bg-white/[0.08] text-white"
                    : "text-zinc-300 hover:bg-white/[0.05]"
                }`}
              >
                {isEditing ? (
                  <input
                    value={editingTitle}
                    onChange={(e) =>
                      setEditingTitle(e.target.value)
                    }
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        saveEditedTitle(conversation.id);
                      }

                      if (e.key === "Escape") {
                        setEditingId(null);
                        setEditingTitle("");
                      }
                    }}
                    autoFocus
                    className="w-full rounded-md bg-black/30 px-2 py-1 text-sm outline-none"
                  />
                ) : (
                  <span className="truncate">
                    {conversation.title}
                  </span>
                )}

                <div className="ml-2 flex items-center gap-1">
                  {isEditing ? (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          saveEditedTitle(
                            conversation.id
                          );
                        }}
                      >
                        <Check className="h-4 w-4 text-green-400" />
                      </button>

                      <button
                        onClick={(e) =>
                          cancelEditing(e)
                        }
                      >
                        <X className="h-4 w-4 text-zinc-400" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={(e) =>
                          startEditing(
                            conversation,
                            e
                          )
                        }
                        className="opacity-0 transition group-hover:opacity-100"
                      >
                        <Pencil className="h-4 w-4 text-indigo-400" />
                      </button>

                      <button
                        onClick={(e) =>
                          handleDeleteConversation(
                            conversation.id,
                            e
                          )
                        }
                        className="opacity-0 transition group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4 text-red-400" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}