"use client";

import { useState } from "react";
import ChatWindow from "@/components/chat/ChatWindow";
import Sidebar from "@/components/layout/Sidebar";
import MemoryPanel from "@/components/memory/MemoryPanel";

export default function AppShell() {
  const [selectedConversationId, setSelectedConversationId] =
    useState<string | null>(null);

  return (
    <main className="h-screen overflow-hidden bg-[#0B0F19] text-white">
      <div className="flex h-full">
        <Sidebar
          selectedConversationId={selectedConversationId}
          onSelectConversation={setSelectedConversationId}
        />

        <section className="min-w-0 flex-1">
          <ChatWindow conversationId={selectedConversationId} />
        </section>

        <MemoryPanel />
      </div>
    </main>
  );
}