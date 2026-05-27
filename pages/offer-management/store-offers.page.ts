import { Locator, Page, expect } from "@playwright/test";

/**
 * Store Offer admin list / export flow.
 * Filter row and export controls are scoped to inputs #s_offer_from_date__gte / #s_offer_to_date__lte
 * so locators stay strict when other modules expose similar "From Date" / "Till Date" fields.
 */
export class StoreOfferManagementPage {
  private page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  readonly offerManagementMenu: Locator;
  readonly storeOfferOption: Locator;

  /** Filter row that contains Store Offer date fields (sibling of export button row). */
  readonly storeOfferFilterRow: Locator;

  readonly exportCsvButton: Locator;
  readonly exportConfirmationModal: Locator;
  readonly confirmButton: Locator;

  readonly fromDateInput: Locator;
  readonly tillDateInput: Locator;
  readonly goButton: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: /log in/i });

    this.offerManagementMenu = page.getByRole("link", { name: /offer management/i });
    this.storeOfferOption = page.getByRole("link", { name: /store offer/i });

    this.storeOfferFilterRow = page.locator("div.search_field_top").filter({
      has: page.locator("#s_offer_from_date__gte"),
    });

    this.exportCsvButton = page.getByRole("button", { name: /export store offers csv/i });

    this.exportConfirmationModal = page.locator(".modal-content").filter({
      hasText: "Export Confirmation",
    });
    this.confirmButton = this.exportConfirmationModal.getByRole("button", { name: /^confirm$/i });

    this.fromDateInput = page.locator("#s_offer_from_date__gte");
    this.tillDateInput = page.locator("#s_offer_to_date__lte");

    // Server HTML uses <input type=" button" value="Go"> (malformed type) — not exposed as role "button"
    this.goButton = this.storeOfferFilterRow.locator('input[value="Go"]');
    this.resetButton = this.storeOfferFilterRow.getByRole("link", { name: /^reset$/i });
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.goto("/admin/login/?next=/admin/");
    await expect(this.usernameInput).toBeVisible();

    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    await this.page.waitForURL(/\/admin\/$/, { waitUntil: "domcontentloaded" });
    await expect(this.page).toHaveURL(/\/admin\/$/);
  }

  async navigateToStoreOffer(): Promise<void> {
    await expect(this.offerManagementMenu).toBeVisible({ timeout: 15000 });
    await this.offerManagementMenu.scrollIntoViewIfNeeded();
    await this.offerManagementMenu.click();
    await this.page.waitForLoadState("domcontentloaded");

    await expect(this.storeOfferOption).toBeVisible({ timeout: 15000 });
    await this.storeOfferOption.scrollIntoViewIfNeeded();
    await this.storeOfferOption.click();

    await expect(this.fromDateInput).toBeVisible();
    await this.page.waitForLoadState("networkidle");
  }

  async clickExportCSV(): Promise<void> {
    await expect(this.exportCsvButton).toBeVisible();
    await this.exportCsvButton.click();
    await expect(this.exportConfirmationModal).toBeVisible();
  }

  async confirmExportPopup(): Promise<void> {
    await expect(this.confirmButton).toBeVisible();
    await this.confirmButton.click();
    await expect(this.confirmButton).not.toBeVisible({ timeout: 15000 });
    await expect(this.fromDateInput).toBeVisible();
  }

  async enterFromDate(date: string): Promise<void> {
    await expect(this.fromDateInput).toBeVisible();
    await this.fromDateInput.fill(date);
    await expect(this.fromDateInput).not.toHaveValue("");
  }

  async enterTillDate(date: string): Promise<void> {
    await expect(this.tillDateInput).toBeVisible();
    await this.tillDateInput.fill(date);
    await expect(this.tillDateInput).not.toHaveValue("");
  }

  async clickGoButton(): Promise<void> {
    await expect(this.goButton).toBeVisible();
    await Promise.all([this.page.waitForLoadState("networkidle"), this.goButton.click()]);
  }

  async clickResetButton(): Promise<void> {
    await expect(this.resetButton).toBeVisible();
    await Promise.all([this.page.waitForLoadState("networkidle"), this.resetButton.click()]);
  }

  async completeExportFlow(fromDate: string, tillDate: string): Promise<void> {
    await this.clickExportCSV();
    await this.confirmExportPopup();
    await this.enterFromDate(fromDate);
    await this.enterTillDate(tillDate);
    await this.clickGoButton();
    await this.clickResetButton();
  }

  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }
}

