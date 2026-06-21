import fs from "node:fs/promises";
import path from "node:path";

export async function getMusicDir(): Promise<string> {
  const configured = process.env.MUSIC_DIR?.trim();
  const dir =
    configured && configured.length > 0
      ? path.resolve(configured.replace(/^~(?=$|\/|\\)/, process.env.HOME ?? ""))
      : path.join(process.cwd(), "music");

  await fs.mkdir(dir, { recursive: true });
  return dir;
}

export function safeBasename(name: string): string {
  const base = path.basename(name);
  if (base === "" || base === "." || base === "..") {
    throw new Error("Nombre de archivo inválido");
  }
  return base;
}
