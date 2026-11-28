# Day-of cheat sheet

## The 3 things you do

1. **10:20** – fill `THEME.md` (problem + ideas), run `claude` in this folder, type **`/kickoff`**
   → writes `sprint/01-understand.md` (Gate 1), `02-define.md` (Gate 2), `03-spec.md` (Gate 3), `04-build-prompt.md`, `DESIGN.md`
2. **14:35** – paste `sprint/04-build-prompt.md` into the event's AI tool, or say "build the spec in prototype/"
3. **16:00** – `/test-script`, then **16:20** – `/demo-pitch`

Changed your mind on something? Just say it ("switch to idea B", "persona is a shop owner") and Claude updates all files.

## Prototype

```powershell
cd prototype; npm run dev        # http://localhost:5173
```

Copy it into the team repo at 14:25:

```powershell
git clone <team-repo-url> team; Copy-Item -Recurse prototype\* team\ -Exclude node_modules,dist
```

## Before you leave home

- [ ] Laptop + charger + extension cord, phone hotspot as wifi backup
- [ ] Sign in: Google account (AI Studio, Stitch, Firebase Studio), Figma (GitHub already signed in ✓)
- [ ] Run `gemini` once and sign in
- [ ] In Claude Code: connect Figma MCP (`/mcp` → figma → authenticate) if you want Claude to push screens to Figma
- [ ] Paper + marker for Crazy 8s

## Shortcuts

ShareX record screen: Shift+PrtSc · PowerToys colour picker: Win+Shift+C · text from screenshot: Win+Shift+T
