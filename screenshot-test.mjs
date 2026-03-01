#!/usr/bin/env node
/**
 * Playwright script to capture 8 screenshots:
 * - 1 full page (initial)
 * - 4 format types × 2 surfaces = 8 combinations
 */
import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';
import { join } from 'path';

const BASE_URL = 'http://localhost:5173/';
const OUTPUT_DIR = join(process.cwd(), 'screenshots');

const FORMATS = ['Snap Ad', 'Domino', 'App Install', 'Sponsored Snap'];
const SURFACES = ['Story', 'Spotlight'];

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({
    headless: true,
    channel: process.platform === 'darwin' ? 'chrome' : undefined,
  });
  const context = await browser.newContext({
    viewport: { width: 1400, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  try {
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForSelector('[data-testid="input-panel"], .mock-preview, button', { timeout: 5000 }).catch(() => {});

    // 1. Full page screenshot (initial state: Snap Ad + Story)
    await page.screenshot({ path: join(OUTPUT_DIR, '01-full-page-initial.png'), fullPage: true });
    console.log('Saved: 01-full-page-initial.png');

    let idx = 2;
    for (const format of FORMATS) {
      for (const surface of SURFACES) {
        // Click format button
        await page.getByRole('button', { name: format }).click();
        await page.waitForTimeout(300);

        // Click surface button
        await page.getByRole('button', { name: surface }).click();
        await page.waitForTimeout(300);

        const filename = `0${idx}-${format.replace(/\s+/g, '-')}-${surface}.png`;
        await page.screenshot({ path: join(OUTPUT_DIR, filename), fullPage: true });
        console.log(`Saved: ${filename}`);
        idx++;
      }
    }

    console.log(`\nAll screenshots saved to ${OUTPUT_DIR}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();
