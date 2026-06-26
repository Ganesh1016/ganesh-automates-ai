"use client";

// components/feedback/ThoughtsForm.tsx
import * as React from "react";
import { motion } from "framer-motion";
import { API_BASE_URL } from "../lib/config";

type Props = {
  projectSlug: string;
  endpoint?: string; // defaults to /api/feedback
};

export function ThoughtsForm({
  projectSlug,
  endpoint = `${API_BASE_URL}/api/feedback`,
}: Props) {
  const [message, setMessage] = React.useState("");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [honeypot, setHoneypot] = React.useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot) return; // bot
    if (!message.trim()) return;
    setSending(true);
    setError(null);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectSlug,
          message: message.trim().slice(0, 3000),
          name: name.trim() || undefined,
          email: email.trim() || undefined,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setSent(true);
      setMessage("");
      setName("");
      setEmail("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Something went wrong. Please try again.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-emerald-300"
      >
        Thanks for sharing your thoughts! 🙌
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <textarea
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="What stood out to you? Any questions or suggestions?"
        className="w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none transition focus:border-sky-400/40"
        rows={4}
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name (optional)"
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400/40"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email (optional)"
          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400/40"
        />
      </div>

      {/* Honeypot (hidden from users) */}
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center rounded-2xl bg-linear-to-r from-sky-500 via-blue-500 to-indigo-500 px-4 py-2 text-sm text-white disabled:opacity-60"
      >
        {sending ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
