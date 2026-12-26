import { expect, test } from "bun:test";

test("bun XML rerun", () => {
	expect(process.env.GITHUB_RUN_ATTEMPT).not.toBe("1");
});

test("bun XML control", () => {
	expect(2 + 2).toBe(4);
});
