import { Locator, Page } from "@playwright/test";

export class DashboardPage {
  private page: Page;

  readonly totalOrders: Locator;
  readonly totalRevenue: Locator;
  readonly numberOfStores: Locator;
  readonly sliderbar: Locator;
  readonly notificationIcon: Locator;
  readonly profileicon: Locator;

  constructor(page: Page) {
    this.page = page;

    this.sliderbar = page.locator("img[src='/media/line_bar.png']");
    this.notificationIcon = page.locator(".far.fa-bell.fa-2x");
    this.profileicon = page.locator(".user-image.img-circle.elevation-2");
    this.totalOrders = page.locator('div[class="small-box bg-secondary"] div[class="inner"]');
    this.totalRevenue = page.locator("div[class='small-box bg-warning'] div[class='inner']");
    this.numberOfStores = page.locator("#all_store");
  }

  async openDashboard(): Promise<void> {
    await this.page.goto("/dash");
  }
}

