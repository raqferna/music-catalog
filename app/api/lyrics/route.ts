import fsp from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { generatePdfFromText } from "@/lib/lyricsPdf";
import { getMusicDir, safeBasename } from "@/lib/musicDir";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type Body = {
  baseName: string;
  title?: string;
  lyrics?: string;
  pdfUrl?: string;
};

async function downloadPdf(url: string): Promise<Uint8Array> {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    throw new Error(`No se pudo descargar el PDF (HTTP ${res.status})`);
  }
  const ct = res.headers.get("content-type") ?? "";
  if (!ct.includes("pdf") && !url.toLowerCase().endsWith(".pdf")) {
    throw new Error(`La URL no parece apuntar a un PDF (content-type: ${ct})`);
  }
  const buf = await res.arrayBuffer();
  return new Uint8Array(buf);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Body;
    if (!body?.baseName) {
      return NextResponse.json({ error: "Falta baseName" }, { status: 400 });
    }
    const baseName = safeBasename(body.baseName);
    const dir = await getMusicDir();
    const outPath = path.join(dir, `${baseName}.pdf`);

    let bytes: Uint8Array;
    if (body.pdfUrl && body.pdfUrl.trim().length > 0) {
      bytes = await downloadPdf(body.pdfUrl.trim());
    } else if (body.lyrics && body.lyrics.trim().length > 0) {
      const title = body.title?.trim() || baseName;
      bytes = await generatePdfFromText(title, body.lyrics);
    } else {
      return NextResponse.json(
        { error: "Debes enviar 'lyrics' (texto) o 'pdfUrl'." },
        { status: 400 },
      );
    }

    await fsp.writeFile(outPath, bytes);
    return NextResponse.json({ ok: true, path: outPath, baseName });
  } catch (err) {
    console.error("/api/lyrics error", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Error desconocido" },
      { status: 500 },
    );
  }
}
