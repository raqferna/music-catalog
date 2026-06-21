# Catálogo Musical

App para construir tu biblioteca de instrumentales (karaoke). Importa canciones desde YouTube quitando la voz con [quitar-voz](../quitar-voz), o sube archivos de audio manualmente.

Comparte la misma carpeta de música que **music-lyrics-manager** para reproducir y gestionar letras allí.

## Requisitos

- Node.js 18+
- Python 3 con las dependencias de `quitar-voz` instaladas
- ffmpeg (usado por quitar-voz)
- Proyecto `quitar-voz` en `/Users/raquel/quitar-voz` (o configurar `QUITAR_VOZ_PATH`)

## Configuración

```bash
cp .env.example .env
npm install
```

Variables en `.env`:

| Variable | Descripción |
|----------|-------------|
| `MUSIC_DIR` | Carpeta del catálogo (audios `.wav`, `.mp3`, etc.) |
| `QUITAR_VOZ_PATH` | Ruta al proyecto quitar-voz |
| `PYTHON_PATH` | Python con deps de quitar-voz (p. ej. `quitar-voz/venv/bin/python`). Si no se define, se busca `venv/` dentro de `QUITAR_VOZ_PATH`. |

## Uso

```bash
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001).

### Importar desde YouTube

1. Pega un enlace de YouTube (`watch`, `youtu.be` o `shorts`).
2. Pulsa **Quitar voz**.
3. El proceso descarga el audio, separa la voz con el modelo de quitar-voz y guarda el instrumental en `MUSIC_DIR`.

Puede tardar varios minutos según la duración del vídeo.

### Subir manualmente

Arrastra archivos de audio o usa **Elegir archivos**. Formatos: mp3, wav, m4a, flac, ogg, aac (hasta 200 MB).

## Integración con music-lyrics-manager

Si ambos proyectos usan el mismo `MUSIC_DIR`, las canciones añadidas aquí aparecerán automáticamente en music-lyrics-manager para añadir letras en PDF.

## Arquitectura

```
YouTube URL → /api/songs/import-youtube → import_youtube.py → quitar-voz → MUSIC_DIR
Archivos    → /api/songs/upload         → MUSIC_DIR
Catálogo    → GET /api/songs            → escaneo de MUSIC_DIR
Reproducir  → GET /api/audio/[name]     → streaming con Range
```
