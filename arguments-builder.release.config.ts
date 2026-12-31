import { defineConfig } from "@nsnanocat/arguments-builder";
import { args, output } from "./arguments-builder.full.config.ts";

export default defineConfig({
	args,
	output: {
		preferencePanes: [{ path: "./dist/Biliverse.Enhanced.PreferencePanes.json", scope: "@Biliverse.Enhanced.Settings" }],
		...output,
	},
});
