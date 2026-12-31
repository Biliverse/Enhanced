import { defineConfig } from "@nsnanocat/arguments-builder";
import { endpoint } from "./arguments-builder.full.config.ts";

export default defineConfig({
	args: [endpoint],
	output: {
		surge: { path: "./dist/Biliverse.Enhanced.Rewrite.sgmodule", template: "./template/surge.rewrite.handlebars", transformEgern: { path: "./dist/Biliverse.Enhanced.Rewrite.yaml" } },
		loon: { path: "./dist/Biliverse.Enhanced.Rewrite.lpx", template: "./template/loon.rewrite.handlebars" },
		customItems: [
			{ path: "./dist/Biliverse.Enhanced.Rewrite.srmodule", template: "./template/shadowrocket.rewrite.handlebars" },
			{ path: "./dist/Biliverse.Enhanced.Rewrite.stoverride", template: "./template/stash.rewrite.handlebars" },
		],
	},
});
