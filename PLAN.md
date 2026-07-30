# OpenCode Plugin Implementation & Deferred Backlog

This document records the completed Phase 1 implementation and the Phase 2 deferred backlog for `@codebase-memory/opencode-plugin`.

---

## Phase 1 (Completed in repository)

- **Source**: [`plugins/opencode/index.ts`](file:///Users/sanath/git_views_others/codebase-memory-mcp/plugins/opencode/index.ts)
- **Repo Config**: [`.opencode/opencode.json`](file:///Users/sanath/git_views_others/codebase-memory-mcp/.opencode/opencode.json)
- **Unit Tests**: [`plugins/opencode/test/plugin.test.js`](file:///Users/sanath/git_views_others/codebase-memory-mcp/plugins/opencode/test/plugin.test.js) (Passing)
- **Documentation**: [`plugins/opencode/README.md`](file:///Users/sanath/git_views_others/codebase-memory-mcp/plugins/opencode/README.md)

---

## Phase 2 (Deferred TODO Queue for Future Session)

1. **C Installer Auto-Provisioning (`src/cli/cli.c`)**:
   - Embed `plugins/opencode/index.ts` content inside `src/cli/cli.c`.
   - Update `cbm_upsert_opencode_mcp()` to write `~/.config/opencode/plugins/codebase-memory.ts` and add `"plugin": ["./plugins/codebase-memory.ts"]` to `opencode.json`.
   - Update `cbm_remove_opencode_mcp()` to clean up the plugin file upon uninstall.
2. **Smoke Test Verification (`scripts/smoke-test.sh`)**:
   - Add automated test assertions verifying C installer deployment and cleanup for OpenCode plugins.
3. **NPM Publishing**:
   - Publish `@codebase-memory/opencode-plugin` to npm repository.
