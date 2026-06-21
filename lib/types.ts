export type Song = {
  file: string;
  baseName: string;
  title: string;
  size: number;
  modifiedAt: number;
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
