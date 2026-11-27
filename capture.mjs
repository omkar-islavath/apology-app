import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/omkar/.gemini/antigravity/brain/39dd8ec5-395f-4c8e-9c20-b446c4ffec64';
const BASE_URL = 'http://localhost:5173';

async function capture() {
  const browser = await chromium.launch({ headless: true });

  // 1. Desktop 1440x900
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'bubu-1-main-desktop.png') });
  console.log('Saved bubu-1-main-desktop.png');

  // Open Game
  const gameBtn = page.locator('button:has-text("Smash Dudu")');
  await gameBtn.click();
  await page.waitForTimeout(500);

  // Bonk Dudu 3 times
  const duduTarget = page.locator('div[role="button"][aria-label*="smash"]');
  for (let i = 0; i < 3; i++) {
    await duduTarget.click({ force: true });
    await page.waitForTimeout(200);
  }
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'bubu-2-game-desktop.png') });
  console.log('Saved bubu-2-game-desktop.png');

  // Back to apology
  await page.locator('button:has-text("Back")').click({ force: true });
  await page.waitForTimeout(400);

  // Click Yes
  await page.locator('[data-testid="yes-button"]').click({ force: true });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'bubu-3-forgiven-desktop.png') });
  console.log('Saved bubu-3-forgiven-desktop.png');

  // 2. Mobile 390x844
  const mobilePage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(600);
  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, 'bubu-4-main-mobile.png') });
  console.log('Saved bubu-4-main-mobile.png');

  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch(err => {
  console.error(err);
  process.exit(1);
});
