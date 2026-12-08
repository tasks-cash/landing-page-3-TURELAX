"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paperclip, Send, Smile, Check, CheckCheck } from "lucide-react";
import Button from "../Button";
import MessageAttachments, { type MessageAttachmentData } from "../MessageAttachments";
import PendingAttachments from "../PendingAttachments";
import { usePendingAttachments } from "@/lib/hooks/usePendingAttachments";
import { useToast } from "@/components/ui/Toast";

type Message = {
  id: string;
  from: "me" | "them";
  author: string;
  text: string;
  time: string;
  displayedLabel?: string;
  status?: "sent" | "delivered" | "read";
  edited?: boolean;
  attachments?: MessageAttachmentData[];
};

type MessageComposerProps = {
  messages: Message[];
  onSend: (text: string, attachmentIds: string[], date?: string, time?: string) => Promise<void>;
  recipientName: string;
  conversationId?: string;
  sending?: boolean;
};

const EMOJIS = ["👍", "✅", "🚀", "💡", "🙏", "⭐"];

export default function MessageComposer({
  messages,
  onSend,
  recipientName,
  conversationId,
  sending = false,
}: MessageComposerProps) {
  const toast = useToast();
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  // Optional displayed send date & time (empty → current date/time).
  const [sendDate, setSendDate] = useState("");
  const [sendTime, setSendTime] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    pending,
    addFiles,
    remove: removePending,
    clear: clearPending,
    ids: pendingIds,
    uploading: uploadingAttachments,
  } = usePendingAttachments(conversationId ?? null, (msg) => toast.error("Upload failed", msg));

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!text) {
      setTyping(false);
      return;
    }
    setTyping(true);
    const t = window.setTimeout(() => setTyping(false), 1200);
    return () => window.clearTimeout(t);
  }, [text]);

  async function handleSend() {
    if ((!text.trim() && pendingIds.length === 0) || sending) return;
    const msg = text.trim();
    setText("");
    await onSend(msg, pendingIds, sendDate || undefined, sendTime || undefined);
    clearPending();
    setSendDate("");
    setSendTime("");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={scrollRef} className="lux-message-thread flex-1 space-y-3 overflow-y-auto px-5 py-5">
        <AnimatePresence initial={false}>
          {messages.map((message, i) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25, delay: i * 0.02 }}
              className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  message.from === "me"
                    ? "rounded-br-md border border-indigo-500/20 bg-indigo-500/10 text-zinc-100"
                    : "rounded-bl-md border border-white/[0.08] bg-white/[0.04] text-zinc-300"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                {message.attachments && message.attachments.length > 0 && (
                  <MessageAttachments attachments={message.attachments} />
                )}
                <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] text-zinc-600">
                  {message.edited && <span>(edited)</span>}
                  <span title={message.time}>{message.displayedLabel || message.time}</span>
                  {message.from === "me" && (
                    message.status === "read" ? (
                      <CheckCheck className="h-3 w-3 text-indigo-400" />
                    ) : (
                      <Check className="h-3 w-3 text-zinc-600" />
                    )
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-2">
            <div className="lux-typing-indicator flex gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
              <span /><span /><span />
            </div>
            <span className="text-[11px] text-zinc-600">You are typing...</span>
          </motion.div>
        )}
      </div>

      <div className="relative border-t border-white/[0.06] bg-white/[0.015] px-4 py-3.5">
        {showEmoji && (
          <div className="absolute bottom-full left-4 mb-2 flex gap-1 rounded-xl border border-white/[0.08] bg-[#0c0c0e]/95 p-2 backdrop-blur-xl">
            {EMOJIS.map((e) => (
              <button key={e} type="button" onClick={() => { setText((t) => t + e); setShowEmoji(false); }} className="rounded-lg p-2 text-lg hover:bg-white/[0.06]">
                {e}
              </button>
            ))}
          </div>
        )}
        <PendingAttachments items={pending} onRemove={removePending} />
        <div className="mb-2.5 flex flex-wrap items-end gap-2">
          <label className="flex flex-col gap-1 text-[10px] text-zinc-500">
            Send date
            <input
              type="date"
              value={sendDate}
              onChange={(e) => setSendDate(e.target.value)}
              className="h-9 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 text-xs text-zinc-100 focus:border-indigo-500/30 focus:outline-none [color-scheme:dark]"
            />
          </label>
          <label className="flex flex-col gap-1 text-[10px] text-zinc-500">
            Send time
            <input
              type="time"
              value={sendTime}
              onChange={(e) => setSendTime(e.target.value)}
              className="h-9 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 text-xs text-zinc-100 focus:border-indigo-500/30 focus:outline-none [color-scheme:dark]"
            />
          </label>
        </div>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.psd,.ai"
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              if (files.length) addFiles(files);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            aria-label="Attach images or files"
            title="Attach images or files"
            onClick={() => fileInputRef.current?.click()}
            className="lux-dialog-icon-btn"
          >
            <Paperclip className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Emoji" onClick={() => setShowEmoji(!showEmoji)} className="lux-dialog-icon-btn">
            <Smile className="h-4 w-4" />
          </button>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder={`Message ${recipientName.split(" ")[0]}...`}
            className="h-11 min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 text-sm text-zinc-100 placeholder:text-zinc-700 focus:border-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
          />
          <Button
            size="sm"
            icon={<Send className="h-3.5 w-3.5" />}
            className="h-11"
            onClick={handleSend}
            disabled={sending || uploadingAttachments || (!text.trim() && pendingIds.length === 0)}
            loading={sending}
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
