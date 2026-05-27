import { test, expect } from "../../fixtures/test-fixtures";

test.describe("Store Offer Management — export CSV", () => {
  test("end-to-end: login, Store Offer, export CSV, dates, go, reset", async ({ storeOfferManagementPage, page }) => {
    const username = "admin";
    const password = "admin@12345";
    const fromDate = "01-04-2026";
    const tillDate = "01-05-2026";

    await test.step("Login to admin", async () => {
      await storeOfferManagementPage.login(username, password);
      await expect(page).toHaveURL(/\/admin\/$/);
    });

    await test.step("Open Offer Management → Store Offer", async () => {
      await storeOfferManagementPage.navigateToStoreOffer();
      await expect(storeOfferManagementPage.fromDateInput).toBeVisible();
      await expect(storeOfferManagementPage.exportCsvButton).toBeVisible();
    });

    await test.step("Export CSV → confirm modal", async () => {
      await storeOfferManagementPage.clickExportCSV();
      await expect(storeOfferManagementPage.exportConfirmationModal).toBeVisible();
      await storeOfferManagementPage.confirmExportPopup();
    });

    await test.step("Set From / Till dates", async () => {
      await storeOfferManagementPage.enterFromDate(fromDate);
      await storeOfferManagementPage.enterTillDate(tillDate);

      const fromVal = await storeOfferManagementPage.fromDateInput.inputValue();
      const tillVal = await storeOfferManagementPage.tillDateInput.inputValue();
      expect(fromVal.length).toBeGreaterThan(0);
      expect(tillVal.length).toBeGreaterThan(0);
      expect(fromVal).toMatch(/01.*04.*2026|2026.*04.*01/);
      expect(tillVal).toMatch(/01.*05.*2026|2026.*05.*01/);
    });

    await test.step("Run search (Go)", async () => {
      await storeOfferManagementPage.clickGoButton();
      await expect(page).toHaveURL(/admin/);
    });

    await test.step("Reset filters", async () => {
      await storeOfferManagementPage.clickResetButton();
      await expect(page).toHaveURL(/\/admin\/offer\/offer\/?/);
    });
  });
});

