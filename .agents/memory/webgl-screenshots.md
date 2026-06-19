---
name: WebGL screenshots fail in headless env
description: Why R3F/Three.js scenes can't be visually verified via the screenshot tool
---

The `screenshot`/headless browser used by the agent has no GPU and fails to create
a WebGL context ("Error creating WebGL context", "BindToCurrentSequence failed").
Three.js / React Three Fiber Canvases therefore render blank in agent screenshots
even when the code is correct.

**Why:** headless Chromium in this environment lacks GPU/SwiftShader WebGL.

**How to apply:** Do NOT conclude a 3D scene is broken from a blank screenshot.
Verify via typecheck + reading code + browser console logs (look for real WebGL
errors from the *user's* session, not agent screenshot sessions). Real user
browsers do support WebGL. Always ship a WebGL availability check + error-boundary
fallback so users without WebGL get a clear message instead of a blank canvas.

## Timed boot loaders + app_preview screenshots
Each `screenshot` (app_preview) navigates the page fresh, so a timed boot/splash
screen (e.g. a 2s LoadingScreen) is re-triggered on every capture — you'll keep
seeing the loader at an early % and never the post-loader screen. Don't mistake
this for a "stuck loader" bug. Verify post-loader UI by reading code/routing
instead, or temporarily shorten the loader only if truly necessary.
