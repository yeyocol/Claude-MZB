import { test, expect } from '@playwright/test';

interface ConsoleMessage {
  type: string;
  text: string;
  location?: string;
}

test.describe('Frontend Error Detection', () => {
  let consoleMessages: ConsoleMessage[] = [];
  let pageErrors: Error[] = [];

  test.beforeEach(async ({ page }) => {
    consoleMessages = [];
    pageErrors = [];

    // Capture console errors and warnings
    page.on('console', (msg) => {
      if (msg.type() === 'error' || msg.type() === 'warning') {
        consoleMessages.push({
          type: msg.type(),
          text: msg.text(),
          location: msg.location().url,
        });
      }
    });

    // Capture page errors
    page.on('pageerror', (error) => {
      pageErrors.push(error);
    });

    // Capture network errors
    page.on('requestfailed', (request) => {
      console.log(`❌ Failed request: ${request.url()} - ${request.failure()?.errorText}`);
    });
  });

  test('Check for console errors and warnings', async ({ page }) => {
    await page.goto('/');

    // Wait for page to fully load and hydrate
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    // Scroll through the page to trigger all lazy-loaded content
    await page.evaluate(async () => {
      const scrollHeight = document.body.scrollHeight;
      const viewportHeight = window.innerHeight;
      const scrollSteps = Math.ceil(scrollHeight / viewportHeight);

      for (let i = 0; i < scrollSteps; i++) {
        window.scrollTo(0, i * viewportHeight);
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      // Scroll back to top
      window.scrollTo(0, 0);
    });

    await page.waitForTimeout(2000);

    // Test navigation interactions
    const navButtons = page.locator('nav button');
    const count = await navButtons.count();

    if (count > 0) {
      // Click first navigation button if exists
      await navButtons.first().click();
      await page.waitForTimeout(1000);
    }

    // Test back to top button
    const backToTop = page.locator('button[aria-label="Back to top"]');
    if (await backToTop.isVisible()) {
      await backToTop.click();
      await page.waitForTimeout(1000);
    }

    // Report errors
    console.log('\n=== FRONTEND ERROR REPORT ===\n');

    if (consoleMessages.length > 0) {
      console.log(`📋 Console Messages (${consoleMessages.length}):`);
      consoleMessages.forEach((msg, index) => {
        console.log(`  ${index + 1}. [${msg.type.toUpperCase()}] ${msg.text}`);
        if (msg.location) {
          console.log(`     Location: ${msg.location}`);
        }
      });
      console.log('');
    }

    if (pageErrors.length > 0) {
      console.log(`❌ Page Errors (${pageErrors.length}):`);
      pageErrors.forEach((error, index) => {
        console.log(`  ${index + 1}. ${error.message}`);
        console.log(`     ${error.stack}`);
      });
      console.log('');
    }

    // Check for accessibility issues
    const accessibilityIssues = await page.evaluate(() => {
      const issues: string[] = [];

      // Check for images without alt text
      const images = document.querySelectorAll('img:not([alt])');
      if (images.length > 0) {
        issues.push(`${images.length} images without alt text`);
      }

      // Check for buttons without accessible names
      const buttons = document.querySelectorAll('button:not([aria-label]):not(:has(text()))');
      if (buttons.length > 0) {
        issues.push(`${buttons.length} buttons without accessible names`);
      }

      // Check for links without text
      const emptyLinks = document.querySelectorAll('a:not([aria-label]):empty');
      if (emptyLinks.length > 0) {
        issues.push(`${emptyLinks.length} links without text`);
      }

      return issues;
    });

    if (accessibilityIssues.length > 0) {
      console.log('♿ Accessibility Issues:');
      accessibilityIssues.forEach((issue, index) => {
        console.log(`  ${index + 1}. ${issue}`);
      });
      console.log('');
    }

    // Check for layout issues
    const layoutIssues = await page.evaluate(() => {
      const issues: string[] = [];

      // Check for horizontal overflow
      if (document.body.scrollWidth > document.documentElement.clientWidth) {
        issues.push('Horizontal overflow detected (scroll wider than viewport)');
      }

      // Check for invisible elements
      const invisibleElements = Array.from(document.querySelectorAll('*')).filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.width === 0 && rect.height === 0 && el.children.length > 0;
      });

      if (invisibleElements.length > 10) {
        issues.push(`${invisibleElements.length} potentially invisible elements with children`);
      }

      return issues;
    });

    if (layoutIssues.length > 0) {
      console.log('📐 Layout Issues:');
      layoutIssues.forEach((issue, index) => {
        console.log(`  ${index + 1}. ${issue}`);
      });
      console.log('');
    }

    // Save screenshot
    await page.screenshot({ path: 'tests/screenshots/full-page.png', fullPage: true });
    console.log('📸 Full page screenshot saved to tests/screenshots/full-page.png\n');

    console.log('=== END OF REPORT ===\n');

    // Create error summary
    const summary = {
      consoleErrors: consoleMessages.filter(m => m.type === 'error').length,
      consoleWarnings: consoleMessages.filter(m => m.type === 'warning').length,
      pageErrors: pageErrors.length,
      accessibilityIssues: accessibilityIssues.length,
      layoutIssues: layoutIssues.length,
      totalIssues: consoleMessages.filter(m => m.type === 'error').length +
                   pageErrors.length +
                   accessibilityIssues.length +
                   layoutIssues.length,
    };

    console.log('📊 Summary:');
    console.log(`   Console Errors: ${summary.consoleErrors}`);
    console.log(`   Console Warnings: ${summary.consoleWarnings}`);
    console.log(`   Page Errors: ${summary.pageErrors}`);
    console.log(`   Accessibility Issues: ${summary.accessibilityIssues}`);
    console.log(`   Layout Issues: ${summary.layoutIssues}`);
    console.log(`   TOTAL CRITICAL ISSUES: ${summary.totalIssues}\n`);

    // Save detailed report to file
    const report = {
      timestamp: new Date().toISOString(),
      summary,
      consoleMessages,
      pageErrors: pageErrors.map(e => ({ message: e.message, stack: e.stack })),
      accessibilityIssues,
      layoutIssues,
    };

    await page.evaluate((reportData) => {
      console.log('DETAILED_REPORT_JSON:', JSON.stringify(reportData, null, 2));
    }, report);
  });

  test('Test responsive design', async ({ page }) => {
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1920, height: 1080 },
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      await page.screenshot({
        path: `tests/screenshots/${viewport.name.toLowerCase()}.png`,
        fullPage: true
      });

      console.log(`✓ ${viewport.name} (${viewport.width}x${viewport.height}) screenshot saved`);
    }
  });
});
