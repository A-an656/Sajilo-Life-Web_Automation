import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "../shared/base.page";
import { ADMIN } from "../../constants/urls";

export class AllInOnePage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  readonly dashboardCardOrders: Locator;
  readonly dashboardCardRevenue: Locator;
  readonly dashboardCardStores: Locator;
  readonly dashboardStoreCount: Locator;

  readonly sidebarStoreManagement: Locator;
  readonly sidebarOfferManagement: Locator;
  readonly sidebarPlatformOffer: Locator;
  readonly sidebarStoreOffer: Locator;
  readonly sidebarAdminUserManagement: Locator;
  readonly sidebarUserGroups: Locator;
  readonly sidebarDashboard: Locator;

  readonly storeSearchInput: Locator;
  readonly storeGoButton: Locator;
  readonly storeResetLink: Locator;
  readonly storeViewFirst: Locator;
  readonly addStoreLink: Locator;

  readonly platformExportButton: Locator;
  readonly storeOfferExportButton: Locator;
  readonly exportCancelButton: Locator;

  readonly groupsResultTable: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: /log in/i });

    this.dashboardCardOrders = page.locator("div.small-box.bg-secondary");
    this.dashboardCardRevenue = page.locator("div.small-box.bg-warning");
    this.dashboardCardStores = page.locator("#all_store");
    this.dashboardStoreCount = page.locator("#all_store");

    this.sidebarStoreManagement = page.getByRole("link", { name: /store management/i });
    this.sidebarOfferManagement = page.getByRole("link", { name: /offer management/i });
    this.sidebarPlatformOffer = page.getByRole("link", { name: /platform offer/i });
    this.sidebarStoreOffer = page.getByRole("link", { name: /store offer/i });
    this.sidebarAdminUserManagement = page.getByRole("link", { name: /admin-?user management/i });
    this.sidebarUserGroups = page.getByRole("link", { name: /usergroup|user group/i });
    this.sidebarDashboard = page.getByRole("link", { name: /^dashboard$/i });

    this.storeSearchInput = page.locator("#store_name__icontains").or(page.locator("input[name='store_name__icontains']"));
    this.storeGoButton = page.locator("div.search_field_top").filter({ has: this.storeSearchInput }).locator('input[value="Go"]');
    this.storeResetLink = page.locator("div.search_field_top").filter({ has: this.storeSearchInput }).getByRole("link", { name: /^reset$/i });
    this.storeViewFirst = page.locator("table#result_list tbody tr").first().getByRole("link", { name: /^view$/i });
    this.addStoreLink = page.getByRole("link", { name: /add store/i });

    this.platformExportButton = page.getByRole("button", { name: /export platform offers csv/i });
    this.storeOfferExportButton = page.getByRole("button", { name: /export store offers csv/i });
    this.exportCancelButton = page.locator(".modal-content").getByRole("button", { name: /^cancel$/i });

    this.groupsResultTable = page.locator("table#result_list");
  }

  async login(username: string, password: string): Promise<void> {
    await this.goto(ADMIN.login);
    await this.h.fill(this.usernameInput, username);
    await this.h.fill(this.passwordInput, password);
    await this.h.click(this.loginButton);
    await expect(this.page).toHaveURL(/\/admin\/?/);
  }

  async readDashboardStoreCount(): Promise<number> {
    await expect(this.dashboardStoreCount).toBeVisible();
    const raw = (await this.dashboardStoreCount.textContent()) ?? "0";
    const match = raw.replace(/,/g, "").match(/\d+/);
    return Number(match?.[0] ?? "0");
  }

  async openStoreManagement(): Promise<void> {
    await this.h.click(this.sidebarStoreManagement);
    await expect(this.page).toHaveURL(/store/i);
  }

  async runStoreSearch(term: string): Promise<void> {
    await expect(this.storeSearchInput).toBeVisible();
    await this.h.fill(this.storeSearchInput, term);
    await this.h.click(this.storeGoButton);
    await this.page.waitForLoadState("domcontentloaded");
    await this.h.click(this.storeResetLink);
  }

  async openFirstStoreAndReturn(): Promise<void> {
    await expect(this.storeViewFirst).toBeVisible();
    await this.h.click(this.storeViewFirst);
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.goBack();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async openAddStoreAndReturn(): Promise<void> {
    if (await this.addStoreLink.isVisible().catch(() => false)) {
      await this.h.click(this.addStoreLink);
      await this.page.waitForLoadState("domcontentloaded");
      await this.page.goBack();
      await this.page.waitForLoadState("domcontentloaded");
    }
  }

  async openPlatformOffersAndCancelExportModal(): Promise<void> {
    if (await this.sidebarOfferManagement.isVisible().catch(() => false)) {
      await this.h.click(this.sidebarOfferManagement);
    }
    if (await this.sidebarPlatformOffer.isVisible().catch(() => false)) {
      await this.h.click(this.sidebarPlatformOffer);
    } else {
      await this.goto("/admin/orders/coupon/");
    }
    await expect(this.platformExportButton).toBeVisible();
    await this.h.click(this.platformExportButton);
    await expect(this.exportCancelButton).toBeVisible();
    await this.h.click(this.exportCancelButton);
  }

  async openStoreOffersAndCancelExportModal(): Promise<void> {
    if (await this.sidebarOfferManagement.isVisible().catch(() => false)) {
      await this.h.click(this.sidebarOfferManagement);
    }
    if (await this.sidebarStoreOffer.isVisible().catch(() => false)) {
      await this.h.click(this.sidebarStoreOffer);
    } else {
      await this.goto("/admin/offer/offer/");
    }
    await expect(this.storeOfferExportButton).toBeVisible();
    await this.h.click(this.storeOfferExportButton);
    await expect(this.exportCancelButton).toBeVisible();
    await this.h.click(this.exportCancelButton);
  }

  async openUserGroupsAndValidate(): Promise<void> {
    await this.h.click(this.sidebarAdminUserManagement);
    await expect(this.sidebarUserGroups).toBeVisible({ timeout: 15000 });
    await this.h.click(this.sidebarUserGroups);
    await expect(this.groupsResultTable).toBeVisible();
  }

  async returnToDashboard(): Promise<void> {
    if (await this.sidebarDashboard.isVisible().catch(() => false)) {
      await this.h.click(this.sidebarDashboard);
    } else {
      await this.goto("/admin/");
    }
    await expect(this.page).toHaveURL(/\/admin\/?/);
    await expect(this.dashboardCardOrders).toBeVisible();
    await expect(this.dashboardCardRevenue).toBeVisible();
    await expect(this.dashboardCardStores).toBeVisible();
  }
}

