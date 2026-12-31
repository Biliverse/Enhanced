import { defineConfig } from "@nsnanocat/arguments-builder";
import { args } from "./arguments-builder.full.config.ts";

export default defineConfig({
	args,
	output: {
		preferencePanes: [{ path: "./dist/Biliverse.Enhanced.dev.PreferencePanes.json", scope: "@Biliverse.Enhanced.Settings" }],
		surge: { path: "./dist/Biliverse.Enhanced.dev.sgmodule", template: "./template/surge.dev.handlebars", transformEgern: { path: "./dist/Biliverse.Enhanced.dev.yaml" } },
		loon: { path: "./dist/Biliverse.Enhanced.dev.plugin", template: "./template/loon.dev.handlebars" },
		customItems: [
			{ path: "./dist/Biliverse.Enhanced.dev.srmodule", template: "./template/shadowrocket.dev.handlebars" },
			{ path: "./dist/Biliverse.Enhanced.dev.snippet", template: "./template/quantumultx.dev.handlebars" },
			{ path: "./dist/Biliverse.Enhanced.dev.stoverride", template: "./template/stash.dev.handlebars" },
		],
	},
});
