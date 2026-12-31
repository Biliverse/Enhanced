import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const channel = process.argv[2];
assert.ok(["dev", "release"].includes(channel));
const dev = channel === "dev";
const version = process.env.BUILD_VERSION;
assert.ok(version, "Missing BUILD_VERSION");
const base = dev ? "https://gist.githubusercontent.com/VirgilClyne/97d7611df1c0b29a254ce8f527137576/raw/" : `https://github.com/Biliverse/Enhanced/releases/download/v${version}/`;
const suffix = dev ? ".dev" : "";
const modules = ["sgmodule", "lpx", "stoverride", "snippet", "srmodule", "yaml"];
const bundles = ["request", "response", "config"];
const expected = [...modules.map(ext => `Biliverse.Enhanced${suffix}.${ext}`), ...bundles.map(name => `${name}${suffix}.bundle.js`), `Biliverse.Enhanced.PreferencePanes.json`];
if (!dev) expected.push("boxjs.settings.json");
assert.deepEqual(readdirSync("dist").sort(), expected.sort());
for (const name of expected) {
	const source = readFileSync(`dist/${name}`, "utf8");
	if (name.endsWith(".json")) {
		JSON.parse(source);
		continue;
	}
	assert.ok(source.includes(version), name);
	if (name.endsWith(".js")) {
		assert.doesNotMatch(source, /^import\s/m, name);
		if (name.startsWith("config.")) assert.match(source, /X-PreferencePanes-Version/, name);
	} else {
		assert.doesNotMatch(source, /\{\{[@#]|\{\{version\}\}|\/vundefined\//, name);
		assert.equal(source.split("\n")[0].includes(" β"), dev, name);
		const config = /\.(stoverride|srmodule)$/.test(name) ? `config${suffix}.bundle.js` : "Biliverse.Enhanced.PreferencePanes.json";
		assert.ok(source.includes(base + config), name);
		for (const link of source.split(base).slice(1)) {
			const asset = link.match(/^[\w.-]+/)[0];
			assert.ok(expected.includes(asset), `${name}: ${asset}`);
		}
	}
}
console.log(`Verified ${expected.length} ${channel} artifacts (${version})`);
