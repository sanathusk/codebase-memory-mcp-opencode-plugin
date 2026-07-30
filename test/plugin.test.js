import assert from "node:assert";
import test from "node:test";
import CodebaseMemoryPlugin from "../dist/index.js";

test("OpenCode plugin exports expected hook functions", async () => {
	const plugin = await CodebaseMemoryPlugin();

	assert.strictEqual(typeof plugin["session.created"], "function");
	assert.strictEqual(typeof plugin["tool.execute.before"], "function");
	assert.strictEqual(typeof plugin["tool.execute.after"], "function");
});

test("session.created executes fail-open when cbm binary is not present or returns empty", async () => {
	process.env.CBM_BINARY_PATH = "non_existent_cbm_binary_12345";
	const plugin = await CodebaseMemoryPlugin();

	const res = await plugin["session.created"]();
	assert.strictEqual(res, undefined);
});

test("tool.execute.before executes fail-open for grep tool", async () => {
	process.env.CBM_BINARY_PATH = "non_existent_cbm_binary_12345";
	const plugin = await CodebaseMemoryPlugin();

	const res = await plugin["tool.execute.before"](
		{ tool: "grep", args: { pattern: "test" } },
		{ args: { pattern: "test" } },
	);
	assert.strictEqual(res, undefined);
});

test("tool.execute.after executes fail-open for read tool", async () => {
	process.env.CBM_BINARY_PATH = "non_existent_cbm_binary_12345";
	const plugin = await CodebaseMemoryPlugin();

	await plugin["tool.execute.after"](
		{ tool: "read", args: { path: "README.md" } },
		{ content: "test" },
	);
	assert.ok(true);
});
