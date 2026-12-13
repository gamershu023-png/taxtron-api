# Desktop editor on long projects (2.15.0)

Measured with `tests/smoke/desktop-long-timeline.cjs`: 600 clips, 200 graphics, 1,200 captions and a 20,000-word transcript.

| | 2.14.0 | 2.15.0 |
| --- | --- | --- |
| One edit (commit + redraw) | ~680 ms | ~90 ms |
| One Undo | ~190 ms | ~30 ms |
| Memory growth over 30 edits | ~53 MB | ~18 MB |
| Timeline elements built | 2,400 | ~160 (what's near the view) |

What changed:
- **Timeline window** (`renderTimeline` in `desktop/app.js`): with more than 250 items only those within about two screens of the view are built; scrolling past the edge rebuilds; the selected item is always built.
- **Filmstrips** (`desktop/media-thumbs.js`): sizes come from the element's style (no layout per clip), only clips near the view get one, and a strip drawn for the same clip, size and zoom is reused (up to 300 kept).
- **No forced layouts**: the viewer ruler's width comes from a ResizeObserver; the top bar fit starts from its current level.
- **Undo memory** (`cloneEdlForHistory` in `desktop/edl-store.js`): transcripts are shared between Undo steps. They are never changed in place; a new transcript replaces the entry.

Profile a slow robot with Chrome's profiler through Playwright: `ctx.newCDPSession(page)`, `Profiler.start` / `Profiler.stop`, then sum self time per function.
