# @codebase-memory/opencode-plugin

Native OpenCode plugin for **`codebase-memory-mcp`**. It integrates with OpenCode's plugin event system (`session.created`, `tool.execute.before`, `tool.execute.after`) to provide fail-open graph context population and search augmentation similar to Claude Code native hooks.

---

## What It Does

1. **`session.created`**: Injects initial code discovery context when an OpenCode session starts or resumes.
2. **`tool.execute.before` (`grep`, `glob`, `file_search`)**: Intercepts search commands to run fast graph queries against `codebase-memory-mcp` and injects matching code symbols into OpenCode's `additionalContext`.
3. **`tool.execute.after` (`read`, `read_file`)**: Reports read operations for index coverage checks.

---

## Local Installation & Testing in OpenCode

### Prerequisites

```bash
bun install
```

### Build

```bash
npm run build
```

The compiled plugin will be written to `dist/codebase-memory.js`.

### Option A: Local Plugin Directory (Project Scope)
Copy the compiled plugin to your project's `.opencode/plugins/` directory:

```bash
mkdir -p .opencode/plugins/
cp dist/codebase-memory.js .opencode/plugins/codebase-memory.js
```

Then reference it in your project's `opencode.json`:

```json
{
  "plugin": [
    "./plugins/codebase-memory.js"
  ]
}
```

### Option B: Local Plugin Directory (Global Scope)
Copy the compiled plugin to your user configuration directory:

```bash
mkdir -p ~/.config/opencode/plugins/
cp dist/codebase-memory.js ~/.config/opencode/plugins/codebase-memory.js
```

Then register it in `~/.config/opencode/opencode.json`:

```json
{
  "plugin": [
    "./plugins/codebase-memory.js"
  ]
}
```

---

## Environment Variables

- `CBM_BINARY_PATH`: Custom path to the `codebase-memory-mcp` executable (defaults to `codebase-memory-mcp` on PATH).
