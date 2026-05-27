import type { Locator, Page } from "@playwright/test";
import { flashHighlight } from "./highlight";

type ClickOptions = Parameters<Locator["click"]>[0];
type FillOptions = Parameters<Locator["fill"]>[1];
type CheckOptions = Parameters<Locator["check"]>[0];
type HoverOptions = Parameters<Locator["hover"]>[0];
type SelectOption = Parameters<Locator["selectOption"]>[0];

/**
 * Selenium-style highlighted interactions for demos and debugging.
 */
export class HighlightedActions {
  constructor(private readonly page: Page) {}

  async click(locator: Locator, options?: ClickOptions): Promise<void> {
    await flashHighlight(locator);
    await locator.click(options);
  }

  async fill(locator: Locator, value: string, options?: FillOptions): Promise<void> {
    await flashHighlight(locator);
    await locator.fill(value, options);
  }

  async hover(locator: Locator, options?: HoverOptions): Promise<void> {
    await flashHighlight(locator);
    await locator.hover(options);
  }

  async check(locator: Locator, options?: CheckOptions): Promise<void> {
    await flashHighlight(locator);
    await locator.check(options);
  }

  async uncheck(locator: Locator, options?: CheckOptions): Promise<void> {
    await flashHighlight(locator);
    await locator.uncheck(options);
  }

  async selectOption(locator: Locator, values: SelectOption, options?: Parameters<Locator["selectOption"]>[1]): Promise<void> {
    await flashHighlight(locator);
    await locator.selectOption(values, options);
  }

  get rawPage(): Page {
    return this.page;
  }
}
