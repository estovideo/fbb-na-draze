# Game development toolkit
Independent QA branch. Existing games are not edited.
- npm ci
- npm run lint
- npm run validate:gltf (or node toolkit/validate-gltf.cjs PATH)
- npx playwright install chromium
- npm test (HTML report: playwright-report/index.html)
- Set FBB_VERSION to a different compatible version, default v101.
- npx gltf-transform inspect FILE.glb
- npx gltf-transform optimize INPUT.glb OUTPUT.glb (never overwrite original).
- Blender smoke: blender --background --factory-startup --python toolkit/blender-smoke.py -- .toolkit-output
- Aider: use the separate local-only launcher; default model qwen2.5-coder:7b. 
CI uses standard public GitHub runners; no paid AI API, no automatic deployment or game-content changes.
Mobile test is Chromium emulation, not real iOS hardware. Visual collisions and FPS require dedicated game probes and hardware.
