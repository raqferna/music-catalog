"use client";

import { useState } from "react";
import { isYoutubeUrl } from "@/lib/audio";
import { Link, Loader } from "./icons";

type Props = {
  onImported: (file: string) => void | Promise<void>;
};

export default function YoutubeImporter({ onImported }: Props) {
  const [url, setUrl] = useState("");
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleImport(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    if (!isYoutubeUrl(trimmed)) {
      setError("Pega un enlace válido de YouTube (watch, youtu.be o shorts).");
      setMessage(null);
      return;
    }

    setImporting(true);
    setError(null);
    setMessage("Descargando y quitando la voz… puede tardar varios minutos.");

    try {
      const res = await fetch("/api/songs/import-youtube", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error ?? `HTTP ${res.status}`);
      }

      const label = data.title || data.baseName || data.file;
      setMessage(`Instrumental añadido: ${label}`);
      setUrl("");
      await onImported(data.file);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al importar");
      setMessage(null);
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="space-y-2">
      <form onSubmit={(e) => void handleImport(e)} className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/50">
          <Link className="h-3.5 w-3.5 text-cyan-300" />
          Importar desde YouTube
        </div>
        <div className="flex gap-2">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=…"
            disabled={importing}
            className="min-w-0 grow rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-cyan-400/50 focus:bg-white/10 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={importing || !url.trim()}
            className="shrink-0 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {importing ? (
              <span className="flex items-center gap-2">
                <Loader className="h-4 w-4 animate-spin-slow" />
                Procesando…
              </span>
            ) : (
              "Quitar voz"
            )}
          </button>
        </div>
      </form>

      {importing ? (
        <p className="animate-pulse-glow text-xs text-cyan-200/90">
          {message}
        </p>
      ) : message ? (
        <p className="text-xs text-emerald-300/90">{message}</p>
      ) : null}
      {error ? <p className="text-xs text-red-300/90">{error}</p> : null}
    </div>
  );
}
