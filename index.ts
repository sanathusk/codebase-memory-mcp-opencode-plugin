export interface OpenCodePluginInput {
	client?: unknown;
	project?: unknown;
}

interface HookAugmentResponse {
	hookSpecificOutput?: {
		additionalContext?: string;
	};
}

async function runHookAugment(
	args: string[],
	_stdinPayload?: string,
): Promise<HookAugmentResponse | null> {
	try {
		const binaryPath = process.env.CBM_BINARY_PATH || "codebase-memory-mcp";
		const proc = Bun.spawn([binaryPath, "hook-augment", ...args], {
			timeout: 4000,
		});
		const stdout = await new Response(proc.stdout).text();

		if (!stdout?.trim()) return null;

		return JSON.parse(stdout);
	} catch {
		return null;
	}
}

async function CodebaseMemoryPlugin(_ctx?: OpenCodePluginInput) {
	return {
		/**
		 * Session Created Event Hook:
		 * Injects initial code discovery context when an OpenCode session starts or resets.
		 */
		"session.created": async () => {
			const res = await runHookAugment(["--event", "SessionStart"]);
			if (res?.hookSpecificOutput?.additionalContext) {
				return {
					additionalContext: res.hookSpecificOutput.additionalContext,
				};
			}
		},

		/**
		 * Pre-Tool Execution Hook:
		 * Intercepts code search operations (grep, glob, file_search) and populates
		 * matching codebase-memory-mcp graph symbols into additionalContext before search execution.
		 */
		"tool.execute.before": async (
			input: { tool: string; args: unknown },
			output: { args: unknown },
		) => {
			const searchTools = [
				"grep",
				"glob",
				"file_search",
				"search_code",
				"Grep",
				"Glob",
			];
			if (input && searchTools.includes(input.tool)) {
				const payload = JSON.stringify({
					tool: input.tool,
					args: input.args || output?.args,
				});
				const res = await runHookAugment([
					"--event",
					"PreToolUse",
					"--payload",
					payload,
				]);
				if (res?.hookSpecificOutput?.additionalContext) {
					return {
						additionalContext: res.hookSpecificOutput.additionalContext,
					};
				}
			}
		},

		/**
		 * Post-Tool Execution Hook:
		 * Intercepts file reading operations to report coverage to codebase-memory-mcp.
		 */
		"tool.execute.after": async (
			input: { tool: string; args: unknown },
			_result: unknown,
		) => {
			const readTools = ["read", "read_file", "view_file", "Read"];
			if (input && readTools.includes(input.tool)) {
				const payload = JSON.stringify({
					tool: input.tool,
					args: input.args,
				});
				await runHookAugment(["--event", "PostToolUse", "--payload", payload]);
			}
		},
	};
}

export default CodebaseMemoryPlugin;
