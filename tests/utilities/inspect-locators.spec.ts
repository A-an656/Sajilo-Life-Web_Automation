import { test } from "../../fixtures/test-fixtures";

test("Inspect page locators", async ({ page }) => {
  // Login
  await page.goto("/admin/login/?next=/admin/");
  await page.getByPlaceholder("Username").fill("admin");
  await page.getByPlaceholder("Password").fill("admin@12345");
  await page.getByRole("button", { name: /log in/i }).click();

  // Wait for navigation
  await page.waitForURL(/\/admin\/$/, { waitUntil: "networkidle" });

  // Get all links that might be Offer Management related
  console.log("\n=== Searching for Offer Management links ===");
  const allLinks = await page.getByRole("link").all();

  for (const link of allLinks) {
    const text = await link.textContent();
    if (text && (text.toLowerCase().includes("offer") || text.toLowerCase().includes("store"))) {
      console.log(`Found link: "${text}"`);
    }
  }

  // Try to click on Offer Management
  try {
    const offerMgmt = page.getByRole("link", { name: /offer management/i });
    const isVisible = await offerMgmt.isVisible();
    console.log(`\nOffer Management link visible: ${isVisible}`);

    if (isVisible) {
      await offerMgmt.click();
      await page.waitForTimeout(1000);

      // List all visible links after click
      console.log("\n=== Links after clicking Offer Management ===");
      const visibleLinks = await page.getByRole("link").all();

      for (const link of visibleLinks) {
        const text = await link.textContent();
        const visible = await link.isVisible();
        if (text && visible && (text.toLowerCase().includes("offer") || text.toLowerCase().includes("store"))) {
          console.log(`Visible link: "${text}"`);
        }
      }
    }
  } catch (error) {
    console.log(`Error clicking Offer Management: ${error}`);
  }

  // Take screenshot
  await page.screenshot({ path: "inspection-screenshot.png" });
  console.log("\nScreenshot saved to inspection-screenshot.png");
});

