module.exports = {
  testMatch: "playwright.spec.cjs",
  retries: 1,
  reporter: [["list"], ["json", { outputFile: "playwright-report.json" }]],
};
