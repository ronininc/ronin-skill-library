# yt-dlp

Download and extract content from YouTube and other video platforms. Transcripts, metadata, media files.

## When to use
Pulling YouTube video transcripts for content analysis, downloading reference videos, extracting metadata. Key for the content engine — analyzing reels, pulling competitor content, research.

## Commands
Run via `muse.exec`:
- `yt-dlp --skip-download --write-auto-subs --sub-langs en --convert-subs srt -o "%(title)s.%(ext)s" <url>` — download English subtitles/transcript only
- `yt-dlp --print title --print uploader --print duration <url>` — metadata without downloading
- `yt-dlp -f "best[height<=720]" <url>` — download video (720p max, saves space)
- `yt-dlp --extract-audio --audio-format mp3 <url>` — audio only

## Rules
- Transcripts first — don't download full video unless needed
- Respect copyright — this is for analysis and reference, not redistribution
- Keep downloads in /tmp, clean up after use
## Available connectors

Use `muse.connector_search` to find the current connector docs before following recovered instructions.
