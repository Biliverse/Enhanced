import { defineConfig } from "@nsnanocat/arguments-builder";
import { args } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		boxjs: { path: "./dist/boxjs.settings.json", scope: "@Biliverse.Enhanced.Settings" },
		surge: {
			path: "./dist/Biliverse.Enhanced.sgmodule",
			transformEgern: {
				path: "./dist/Biliverse.Enhanced.yaml",
			},
		},
		loon: {
			path: "./dist/Biliverse.Enhanced.lpx",
		},
		customItems: [
			{
				path: "./dist/Biliverse.Enhanced.stoverride",
				template: "./template/stash.handlebars",
			},
			{
				path: "./dist/Biliverse.Enhanced.snippet",
				template: "./template/quantumultx.handlebars",
			},
			{
				path: "./dist/Biliverse.Enhanced.srmodule",
				template: "./template/shadowrocket.handlebars",
			},
		],
		preferencePanes: [{ path: "./dist/Biliverse.Enhanced.PreferencePanes.json", scope: "@Biliverse.Enhanced.Settings" }],
	},
	args,
});
