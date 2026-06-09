import { useEffect, useRef, useState } from "react";
import ChatInput from "./components/ChatInput";
import MessageBubble from "./components/MessageBubble";
import TypingIndicator from "./components/TypingIndicator";
import { getConversation, sendMessage } from "./services/chatApi";
import type { Message } from "./types/chat";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(
    () => localStorage.getItem("conversationId") || null,
  );
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!conversationId) return;

    const fetchConversation = async () => {
      try {
        const data = await getConversation(conversationId);
        setMessages(data.messages);
      } catch (error) {
        const err = error as { status?: number };
        if (err.status === 404) {
          setConversationId(null);
          localStorage.removeItem("conversationId");
        } 
        console.error("Error fetching conversation:", error);
      }
    };

    fetchConversation();
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (messageText: string) => {
    const trimmedMessage = messageText.trim();
    if (!trimmedMessage || loading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: "USER",
      text: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const data = await sendMessage(trimmedMessage, conversationId ?? undefined);
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        sender: "AI",
        text: data.reply,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);

      if (!conversationId) {
        setConversationId(data.conversationId);
        localStorage.setItem("conversationId", data.conversationId);
      }
    }
    catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: "AI",
          text: "Sorry, something went wrong while sending your message. Please try again later.",
          createdAt: new Date().toISOString(),
        },
      ]);
      console.error("Error sending message:", error);
    }
    finally {
      setLoading(false);
    }
  }

  const handleNewChat = () => {
    setMessages([]);
    setLoading(false);
    setConversationId(null);
    localStorage.removeItem("conversationId");
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex w-full max-w-5xl flex-col bg-white shadow-sm ring-1 ring-slate-200">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
                AI Support Agent
              </h1>
              <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Online
              </div>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              New Chat
            </button>
          </div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            {messages.length === 0 ? (
              <div className="flex min-h-full items-center justify-center py-16 text-center">
                <div className="max-w-xl">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-2xl text-white shadow-sm">
                    ✦
                  </div>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    How can we help today?
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                    Ask about orders, shipping, returns, or anything else and I’ll do my best to help.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}

                {loading && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
            <ChatInput onSend={handleSend} disabled={loading} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
