import { expect, test, type Locator, type Page } from '@playwright/test';
import { mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

export class BasePage {
  private static readonly screenshotsRootDir = 'screanshots';
  private static readonly cleanedTestCases = new Set<string>();

  constructor(protected readonly page: Page) {}

  public async getElementScreenshot(
    element: Locator,
    fileName: string
  ): Promise<void> {
    const testCaseName = test.info().title.replace(/[^a-zA-Z0-9_-]/g, '_');
    const testCaseDir = join(BasePage.screenshotsRootDir, testCaseName);

    if (!BasePage.cleanedTestCases.has(testCaseName)) {
      rmSync(testCaseDir, { recursive: true, force: true });
      BasePage.cleanedTestCases.add(testCaseName);
    }

    mkdirSync(testCaseDir, { recursive: true });

    const path = join(testCaseDir, fileName);
    await expect(element).toBeVisible();
    await element.screenshot({ path });
  }
}