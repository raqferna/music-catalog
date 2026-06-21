import { NextRequest, NextResponse } from "next/server";
import { isYoutubeUrl } from "@/lib/audio";
import { getMusicDir } from "@/lib/musicDir";
import { importSongFromYoutube } from "@/lib/youtubeImport";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 600;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string };
    const url = body.url?.trim() ?? "";

    if (!url) {
      return NextResponse.json({ error: "Falta la URL de YouTube" }, { status: 400 });
    }

    if (!isYoutubeUrl(url)) {
      return NextResponse.json(
        {
          error:
            "Enlace no reconocido. Usa un enlace de YouTube (youtube.com/watch, youtu.be o shorts).",
        },
        { status: 400 },
      );
    }

    const dir = await getMusicDir();
    const result = await importSongFromYoutube(url, dir);

    return NextResponse.json(result);
  } catch (err) {
    console.error("/api/songs/import-youtube error", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Error desconocido" },
      { status: 500 },
    );
  }
}
