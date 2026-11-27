import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/omkar/.gemini/antigravity/brain/39dd8ec5-395f-4c8e-9c20-b446c4ffec64';
const BASE_URL = 'http://localhost:5173';

async function testGallery() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  // Click Yes to enter celebration gallery
  await page.locator('[data-testid="yes-button"]').click({ force: true });
  await page.waitForTimeout(600);

  // 1. Tab 1: Begging on Knees
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gallery-1-begging-knees.png') });
  console.log('Saved gallery-1-begging-knees.png');

  // Click interactive action "Give Dudu head pats"
  await page.locator('button:has-text("Give Dudu head pats")').click({ force: true });
  await page.waitForTimeout(300);

  // 2. Tab 2: Kisses
  await page.locator('button:has-text("Kisses")').click({ force: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gallery-2-kisses.png') });
  console.log('Saved gallery-2-kisses.png');

  // 3. Tab 3: Big Hugs
  await page.locator('button:has-text("Big Hugs")').click({ force: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gallery-3-hugs.png') });
  console.log('Saved gallery-3-hugs.png');

  // 4. Tab 4: Treats
  await page.locator('button:has-text("Treats")').click({ force: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gallery-4-treats.png') });
  console.log('Saved gallery-4-treats.png');

  // 5. Tab 5: Forever
  await page.locator('button:has-text("Forever")').click({ force: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'gallery-5-forever.png') });
  console.log('Saved gallery-5-forever.png');

  // Mobile screenshot of gallery
  const mobilePage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(600);
  await mobilePage.locator('[data-testid="yes-button"]').tap({ force: true });
  await mobilePage.waitForTimeout(600);
  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, 'gallery-mobile-knees.png') });
  console.log('Saved gallery-mobile-knees.png');

  await browser.close();
  console.log('Gallery test completed successfully!');
}

testGallery().catch((err) => {
  console.error(err);
  process.exit(1);
});
