const { test, expect } = require("@playwright/test");

test("Playwright JSON retry", ({}, info) => {
  expect(info.retry).toBe(1);
});

test("Playwright JSON control", () => {
  expect(2 + 2).toBe(4);
});

test("Playwright expected failure", () => {
  test.fail();
  expect(false).toBe(true);
});

test.skip("Playwright skip", () => {});
