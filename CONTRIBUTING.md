# Contributing to react-toast-native

PRs welcome. Here's how to get started.

## Setup

```bash
git clone https://github.com/iamadhitya1/react-toast-native
cd react-toast-native
```

No build step — the library is plain React source files in `src/`. Import directly.

## Project structure

```
src/
  index.js          # exports
  ToastProvider.jsx # all logic lives here
```

## What's in scope

- Bug fixes
- New toast types or positioning options
- Accessibility improvements (ARIA, keyboard dismiss)
- Performance improvements
- Documentation fixes

## Guidelines

- **Zero runtime dependencies** — keep it that way. No external packages.
- Match existing code style: plain JS, inline styles, no CSS files
- Test your change in a real Vite/React app before submitting
- One feature or fix per PR — don't bundle unrelated changes

## Submitting a PR

1. Fork the repo
2. Create a branch: `git checkout -b fix/your-fix-name`
3. Make your change
4. Open a PR against `main` with a clear title and description of what changed and why

---

MIT © 2025 M Adhitya · [Rewrite Labs](https://rewritelabs.vercel.app)
