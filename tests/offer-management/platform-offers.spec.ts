import { expect, test } from "../../fixtures/test-fixtures";

test.describe("Platform Offers Management", () => {
  test.setTimeout(120_000);

  test("admin journey: navigation, export modal, list actions, search, dates, row actions", async ({
    loginPage,
    platformOffersManagementPage,
    page,
  }) => {
    const exportBtn = page.getByRole("button", { name: /export platform offers csv/i });

    await test.step("Login", async () => {
      await loginPage.gotoLoginPage();
      await loginPage.usernameInput.fill("admin");
      await loginPage.passwordInput.fill("admin@12345");
      await loginPage.loginButton.click();
      await page.waitForURL(/\/admin\//, { waitUntil: "domcontentloaded" });
      await expect(page).toHaveURL(/\/admin\//);
    });

    await test.step("Navigate to Platform Offer", async () => {
      await platformOffersManagementPage.navigateToPlatformOffers();
      await expect(exportBtn).toBeVisible();
    });

    await test.step("Profile and notification (smoke)", async () => {
      await platformOffersManagementPage.clickProfileIcon();
      await platformOffersManagementPage.clickProfileIcon();
      await platformOffersManagementPage.clickNotificationIcon();
      await platformOffersManagementPage.goBackInBrowser();
      await expect(exportBtn).toBeVisible();
    });

    await test.step("Export CSV — open modal, cancel, confirm", async () => {
      await platformOffersManagementPage.exportCSV();
      await platformOffersManagementPage.cancelExportPopup();
      await expect(exportBtn).toBeVisible();

      await platformOffersManagementPage.exportCSV();
      await platformOffersManagementPage.confirmExportPopup();
      await expect(exportBtn).toBeVisible();
    });

    await test.step("Select all / clear select all", async () => {
      await platformOffersManagementPage.selectAllCheckboxes();
      await platformOffersManagementPage.clearSelectAllCheckboxes();
    });

    await test.step("Row checkboxes (dynamic PKs)", async () => {
      const pks = await platformOffersManagementPage.listVisibleRowPks();
      expect(pks.length).toBeGreaterThan(0);

      await platformOffersManagementPage.selectSingleCheckbox(pks[0]);
      await platformOffersManagementPage.clearSingleCheckbox(pks[0]);

      if (pks.length >= 2) {
        await platformOffersManagementPage.selectSingleCheckbox(pks[1]);
        await platformOffersManagementPage.clearSingleCheckbox(pks[1]);
      }
    });

    await test.step("Bulk delete — cancel then optional confirm on a non-first row", async () => {
      let pks = await platformOffersManagementPage.listVisibleRowPks();
      expect(pks.length).toBeGreaterThan(0);

      await platformOffersManagementPage.selectSingleCheckbox(pks[0]);
      await platformOffersManagementPage.chooseDeleteAction();
      await platformOffersManagementPage.performDeleteAction(false);
      await expect(exportBtn).toBeVisible();

      pks = await platformOffersManagementPage.listVisibleRowPks();
      expect(pks.length).toBeGreaterThan(0);

      if (pks.length >= 2) {
        const victim = pks[pks.length - 1];
        await platformOffersManagementPage.selectSingleCheckbox(victim);
        await platformOffersManagementPage.chooseDeleteAction();
        await platformOffersManagementPage.performDeleteAction(true);
        await page.waitForLoadState("domcontentloaded");
      }
    });

    await test.step("Reset filters (full list before row links)", async () => {
      await platformOffersManagementPage.resetFilters();
      await expect(page).toHaveURL(/admin/);
    });

    await test.step("Activate then deactivate first row", async () => {
      await platformOffersManagementPage.activateOffer();
      await expect(page).toHaveURL(/admin/);
      await platformOffersManagementPage.deactivateOffer();
      await expect(page).toHaveURL(/admin/);
    });

    await test.step("View then Edit (first row)", async () => {
      await platformOffersManagementPage.viewOffer();
      await expect(page).not.toHaveURL(/\/admin\/login/);
      await platformOffersManagementPage.goBackInBrowser();

      await platformOffersManagementPage.editOffer();
      await expect(page).not.toHaveURL(/\/admin\/login/);
      await platformOffersManagementPage.goBackInBrowser();
      await expect(exportBtn).toBeVisible();
    });

    await test.step("Search", async () => {
      await platformOffersManagementPage.searchOffer("Test Offer");
      await expect(page).toHaveURL(/admin/);
      await platformOffersManagementPage.searchOffer("type");
      await expect(page).toHaveURL(/admin/);
    });

    await test.step("Filter by date range", async () => {
      await platformOffersManagementPage.filterByDate("2024-01-01", "2024-12-31");
      await expect(page).toHaveURL(/admin/);
      await platformOffersManagementPage.resetFilters();
      await expect(page).toHaveURL(/admin/);
    });
  });
});

