export type Song = {
  file: string;
  baseName: string;
  title: string;
  size: number;
  modifiedAt: number;
  hasLyrics: boolean;
};

export type LyricSearchResult = {
  id: number;
  title: string;
  artist: string;
  album?: string;
  duration?: number;
  snippet: string;
  hasFullLyrics: boolean;
  source: "lrclib";
};

export type YoutubeImportResult = {
  ok: true;
  baseName: string;
  artist: string;
  title: string;
  file: string;
  lyrics: string | null;
  lyricsSource: string | null;
  hasLyrics: boolean;
  message: string;
};
