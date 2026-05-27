import { expect, test } from "../../fixtures/test-fixtures";

/**
 * Covers critical Store Management flows aligned with manual TCs:
 * TC_006 page load, TC_001/009 sidebar toggle, TC_004/012/013 profile & notification,
 * TC_015–017 search/Go/Reset, TC_019–024 Export CSV modal, TC_032 select all,
 * TC_081–082 Add Store navigation, TC_044 View first row.
 */
test.describe("Store Management", () => {
  test.setTimeout(120_000);

  test("critical path: navigation, filters, export modal, add store, view", async ({ loginPage, storeManagementPage, page }) => {
    await test.step("Login (pre-condition)", async () => {
      await loginPage.gotoLoginPage();
      await loginPage.usernameInput.fill("admin");
      await loginPage.passwordInput.fill("admin@12345");
      await loginPage.loginButton.click();
      await page.waitForURL(/\/admin\//, { waitUntil: "domcontentloaded" });
      await expect(page).toHaveURL(/\/admin\//);
    });

    await test.step("TC_006 / TC_007 — Navigate to Store Management and page loads", async () => {
      await storeManagementPage.navigateToStoreManagement();
      await storeManagementPage.expectStoreManagementPageLoaded();
    });

    await test.step("TC_001 / TC_009 — Sidebar toggle", async () => {
      const exportBtn = page.getByRole("button", { name: /export store csv/i });
      await expect(exportBtn).toBeVisible();
      await storeManagementPage.toggleSidebar();
      await expect(exportBtn).toBeVisible();
      await storeManagementPage.toggleSidebar();
      await expect(exportBtn).toBeVisible();
    });

    await test.step("TC_004 / TC_012 / TC_013 — Profile & notification smoke", async () => {
      await storeManagementPage.clickProfileIcon();
      await storeManagementPage.clickProfileIcon();
      await storeManagementPage.clickNotificationIcon();
      await storeManagementPage.goBackInBrowser();
      await storeManagementPage.gotoStoreManagementDirectly();
    });

    await test.step("TC_019 / TC_021 / TC_023 — Export CSV modal: open, Cancel closes", async () => {
      await storeManagementPage.openExportCsvModal();
      await storeManagementPage.cancelExportModal();
    });

    await test.step("TC_019 / TC_024 — Export modal: open, close with X", async () => {
      await storeManagementPage.openExportCsvModal();
      await storeManagementPage.closeExportModalWithX();
    });

    await test.step("TC_019 / TC_022 — Export modal: open and Confirm", async () => {
      await storeManagementPage.openExportCsvModal();
      await storeManagementPage.confirmExportModal();
    });

    await test.step("TC_015 / TC_016 / TC_017 — Search by name, Go, Reset", async () => {
      await storeManagementPage.searchStoreByNameAndGo("test");
      await expect(page).toHaveURL(/admin/);
      await storeManagementPage.resetStoreFilters();
      await expect(page).toHaveURL(/store/i);
    });

    await test.step("TC_032 — Select all then clear", async () => {
      await storeManagementPage.selectAllStores();
      await storeManagementPage.clearSelectAllStores();
    });

    await test.step("TC_081 / TC_082 — Add Store navigates to add page", async () => {
      await storeManagementPage.clickAddStore();
      await expect(page).toHaveURL(/add|store/i);
      await storeManagementPage.goBackInBrowser();
      await expect(page).toHaveURL(/store/i);
    });

    await test.step("TC_044 — View opens store detail", async () => {
      await storeManagementPage.viewFirstStoreInList();
      await expect(page).not.toHaveURL(/\/admin\/login/);
      await storeManagementPage.goBackInBrowser();
    });
  });
});

