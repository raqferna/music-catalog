"use client";

import type { Song } from "@/lib/types";
import { FileMusic } from "./icons";

type Props = {
  songs: Song[];
  selectedFile: string | null;
  onSelect: (song: Song) => void;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export default function SongList({ songs, selectedFile, onSelect }: Props) {
  if (songs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-white/50">
        Sin resultados para tu búsqueda.
      </div>
    );
  }

  return (
    <ul className="scroll-fancy max-h-[50vh] space-y-2 overflow-y-auto pr-1">
      {songs.map((song) => {
        const active = selectedFile === song.file;
        return (
          <li key={song.file}>
            <button
              type="button"
              onClick={() => onSelect(song)}
              className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                active
                  ? "border-violet-400/40 bg-violet-400/10 shadow-[0_0_0_1px_rgba(167,139,250,0.25)_inset]"
                  : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.06]"
              }`}
            >
              <div
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                  active ? "bg-violet-400/20 text-violet-200" : "bg-white/5 text-white/70"
                }`}
              >
                <FileMusic className="h-5 w-5" />
              </div>
              <div className="min-w-0 grow">
                <div className="truncate text-sm font-medium text-white/90">
                  {song.title}
                </div>
                <div className="truncate text-xs text-white/40">
                  {song.file} · {formatSize(song.size)}
                </div>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
