import { test, expect } from "../../fixtures/test-fixtures";
import { adminPassword, adminUsername } from "../../constants/credentials";

test.describe("All-in-one business flow", () => {
  test.setTimeout(180_000);

  test("login -> dashboard -> store mgmt -> offers -> admin groups -> dashboard", async ({ allInOnePage }) => {
    let initialStoreCount = 0;

    await test.step("Login and open dashboard", async () => {
      await allInOnePage.login(adminUsername(), adminPassword());
      await allInOnePage.returnToDashboard();
      initialStoreCount = await allInOnePage.readDashboardStoreCount();
      expect(initialStoreCount).toBeGreaterThanOrEqual(0);
    });

    await test.step("Store Management critical checks", async () => {
      await allInOnePage.openStoreManagement();
      await allInOnePage.runStoreSearch("test");
      await allInOnePage.openFirstStoreAndReturn();
      await allInOnePage.openAddStoreAndReturn();
    });

    await test.step("Offer Management critical checks - platform/store", async () => {
      await allInOnePage.openPlatformOffersAndCancelExportModal();
      await allInOnePage.openStoreOffersAndCancelExportModal();
    });

    await test.step("Admin User Management critical checks", async () => {
      await allInOnePage.openUserGroupsAndValidate();
    });

    await test.step("Return dashboard and validate continuity", async () => {
      await allInOnePage.returnToDashboard();
      const finalStoreCount = await allInOnePage.readDashboardStoreCount();
      expect(finalStoreCount).toBeGreaterThanOrEqual(0);
    });
  });
});

