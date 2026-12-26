import { expect, test } from "bun:test";

test("JUnit-only rerun", () => {
	if (process.env.SCENARIO !== "rerun") return;
	expect(process.env.GITHUB_RUN_ATTEMPT).not.toBe("1");
});

test("JUnit-only mixed outcomes", () => {
	expect(process.env.SCENARIO).not.toBe("mixed-fail");
});
