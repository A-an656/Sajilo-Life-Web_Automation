import type { Locator, Page } from "@playwright/test";
import { HighlightedActions } from "../../utils/action-helper";

/**
 * Base for page objects: shared navigation and highlighted interactions.
 */
export abstract class BasePage {
  protected readonly h: HighlightedActions;

  constructor(protected readonly page: Page) {
    this.h = new HighlightedActions(page);
  }

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  protected async waitForAdminShell(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
  }
}
