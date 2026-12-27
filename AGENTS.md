<!-- GAMEDEV-ESTO-BEGIN -->
## GameDev toolkit - shared development rules
- Choose and use the best available tool automatically; prefer free local tools.
- Use Ollama/Aider for small code tasks, Blender Python for assets, glTF Validator and Transform for model QA, ESLint and Playwright for web QA, FFmpeg for media, GitHub Actions for CI.
- Toolkit: C:\workspace\GameDevToolkit. Aider launcher: Start-Aider-Local.ps1. Local model: qwen2.5-coder:7b, endpoint http://127.0.0.1:11434.
- No paid APIs without the user's explicit approval. Conserve AI and Commander limits; warn when near limits.
- Inspect project instructions and git status before editing. Preserve existing work and unrelated game content; do not overwrite or reset dirty worktrees.
- Make changes in isolated branches or copies when possible. Never publish or merge unfinished work automatically.
- Run relevant tests after meaningful changes. Report failures, limitations and anything not tested. Do not claim unverified success.
- For FBB use the toolkit scripts npm run lint, npm run validate:gltf, npm test; inspect CI reports. Mobile emulation is not a real iPhone; GPU performance needs real hardware.
<!-- GAMEDEV-ESTO-END -->
