import type { Page } from "@playwright/test";
import { HighlightedActions } from "../../utils/action-helper";

/**
 * Thin facade for shared UI actions (highlighted) used outside class-based POMs if needed.
 */
export class CommonActionsPage {
  readonly h: HighlightedActions;

  constructor(private readonly page: Page) {
    this.h = new HighlightedActions(page);
  }

  get raw(): Page {
    return this.page;
  }
}
