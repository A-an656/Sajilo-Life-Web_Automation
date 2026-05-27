/**
 * Re-export base Playwright test for specs that do not need app fixtures.
 */
export { test as baseTest, expect } from "@playwright/test";
