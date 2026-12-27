import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/friends', '/activity', '/insights', '/settings'];
const VIEWPORTS = [
  { width: 360, height: 740 },
  { width: 393, height: 852 }
];

for (const v of VIEWPORTS) {
  test.describe(`Responsive overlaps at ${v.width}x${v.height}`, () => {
    test.use({ viewport: v });

    for (const route of ROUTES) {
      test(`checks route ${route} for overlaps`, async ({ page }) => {
        await page.goto(route);
        // Wait for hydration or data loading
        await page.waitForTimeout(1000); 

        // Take screenshot
        await page.screenshot({ path: `tests/screenshots/${v.width}x${v.height}-${route.replace('/', 'root')}.png` });

        // On mobile, the bottom nav and FAB should be visible
        const nav = page.locator('nav:visible').first();
        const fab = page.locator('button[aria-label="Add expense"]:visible').first();
        await expect(nav).toBeVisible();
        await expect(fab).toBeVisible();

        const navBox = await nav.boundingBox();
        const fabBox = await fab.boundingBox();
        expect(navBox).not.toBeNull();
        expect(fabBox).not.toBeNull();

        // The fixed add-expense button should remain above the bottom navigation.
        expect(fabBox!.y + fabBox!.height).toBeLessThanOrEqual(navBox!.y + 10);
      });
    }
  });
}
