import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

test("preferences generates only the selected channel and places one link before Home.Tab_default", async () => {
	const root = await mkdtemp(path.join(tmpdir(), "enhanced-preference-panes-"));
	try {
		for (const channel of ["release", "dev"]) {
			const cwd = await mkdtemp(path.join(root, channel));
			execFileSync(path.resolve("node_modules/.bin/arguments-builder"), ["preferences", "-c", path.resolve(`arguments-builder.${channel}.config.ts`)], {
				cwd, env: { ...process.env, PUPPETEER_EXECUTABLE_PATH: path.join(root, "missing-chrome") },
			});
			const file = `Biliverse.Enhanced${channel === "dev" ? ".dev" : ""}.PreferencePanes.json`;
			assert.deepEqual(await readdir(path.join(cwd, "dist")), [file]);
			const settings = JSON.parse(await readFile(path.join(cwd, "dist", file), "utf8"));
			const links = settings.filter(({ id }) => id === "@Biliverse.Enhanced.Settings.Home.Tab");
			assert.deepEqual(links, [{
				id: "@Biliverse.Enhanced.Settings.Home.Tab", name: "[首页] 标签页", type: "url",
				val: "bilibili://main/regionv2", desc: "点击打开 Bilibili 分区页，配置首页标签页。",
			}]);
			assert.equal(settings[settings.indexOf(links[0]) + 1].id, "@Biliverse.Enhanced.Settings.Home.Tab_default");
		}
	} finally {
		await rm(root, { recursive: true, force: true });
	}
});
