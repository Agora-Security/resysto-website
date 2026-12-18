# Product clips

Short muted clips shown on the home page and on the application pages.
One video file per clip serves all four languages: the captions are a WebVTT
file per language, drawn over the video by `static/js/demo-video.js`.

## Files

Everything for a clip named `<name>` lives in `static/videos/`:

| File | What |
|---|---|
| `<name>.mp4` | H.264, 1920×1080 or 1600×900, 24-30 fps, no audio, `-movflags +faststart` |
| `<name>.webm` | VP9 of the same cut, served first |
| `<name>.webp` | Poster: the most telling frame, shown before loading and with reduced motion |
| `<name>.{en,it,es,fr}.vtt` | Captions, one file per site language, same timings |

Target 1.5-3 MB per clip, 15-40 seconds. GitHub Pages serves them; past
roughly 40 MB in total, move them to object storage behind the CDN.

## Using a clip

- Application page header: `video = "<name>"` under `[extra]`.
- A module: `video = "<name>"` in its `[[extra.modules]]` block; it shows above the screenshots.
- Home page: `hero_video = "<name>"` and `in_action_title = "…"` under `[extra]`,
  plus optional `[[extra.showcase]]` blocks with `video`, `title`, `url`.

The template renders nothing until the key is set, so a clip can be wired
page by page as it is produced.

## Captions

Short and few: one line, at most about 60 characters, one every 3-5 seconds,
naming what happens and why it matters ("The AI fills in the assessment,
citing document and page"). Same cue count and timings in all four files, so
a cut is changed once. Example:

```
WEBVTT

00:00.500 --> 00:04.000
A policy is uploaded

00:04.200 --> 00:08.500
The AI proposes the assets and suppliers it names
```
