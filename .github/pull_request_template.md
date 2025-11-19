## Summary
Briefly explain the purpose of this PR and the problem it solves.

## Changes
- Bullet the key changes at a high level
- Note any user-visible behavior updates

## Screenshots / GIFs (optional)
If UI changed, include before/after.

## How to Test
```pwsh
npm install
npm run build
npm run preview
```
Open the preview URL and validate the affected flows.

## Deployment Notes
- Pages base path uses `BASE_PATH` from the workflow. If this PR changes routing or the deploy path, describe the impact here.

## Checklist
- [ ] Minimal, focused diff — no unrelated reformatting
- [ ] Rationale included for notable decisions
- [ ] `npm run build` succeeds locally
- [ ] `npm run preview` sanity-checked
- [ ] README or `.copilot` docs updated if commands/config changed
- [ ] No unnecessary dependencies added, or justification provided
- [ ] A11y basics considered (labels, focus, contrast)
- [ ] SPA fallback (404.html) not broken by changes
- [ ] If routing changed, stated whether using BrowserRouter/HashRouter and why
- [ ] If modifying `vite.config.ts` or `BASE_PATH`, described the impact

## Breaking Changes
List any breaking changes and migration steps, or state "None".
