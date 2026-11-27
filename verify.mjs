import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const ARTIFACT_DIR = 'C:/Users/omkar/.gemini/antigravity/brain/39dd8ec5-395f-4c8e-9c20-b446c4ffec64';
const BASE_URL = 'http://localhost:4173';

async function runVerification() {
  console.log('--- Starting Complete Browser Verification ---');
  const browser = await chromium.launch({ headless: true });
  const report = {
    desktopPassed: false,
    mobilePassed: false,
    narrowPassed: false,
    consoleErrors: [],
    tests: [],
  };

  // Helper to record test step
  function assertStep(name, condition, details = '') {
    if (!condition) {
      console.error(`❌ FAILED: ${name}. ${details}`);
      report.tests.push({ name, status: 'FAILED', details });
      throw new Error(`Step failed: ${name} - ${details}`);
    } else {
      console.log(`✅ PASSED: ${name} ${details ? '(' + details + ')' : ''}`);
      report.tests.push({ name, status: 'PASSED', details });
    }
  }

  // ==========================================
  // 1. DESKTOP TEST (1440 x 900)
  // ==========================================
  console.log('\n--- 1. Testing Desktop Viewport (1440x900) ---');
  const contextDesktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await contextDesktop.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      console.warn('Browser console error:', msg.text());
      report.consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    console.warn('Browser unhandled page error:', err.message);
    report.consoleErrors.push(err.message);
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  // Check initial horizontal overflow
  const desktopOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  assertStep('Desktop initial zero horizontal overflow', !desktopOverflow);

  // Screenshot Stage 1: Envelope
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-1-envelope.png') });
  console.log('Saved screenshot: desktop-1-envelope.png');

  // Verify Envelope open on click
  const envelopeBtn = page.locator('div[role="button"][aria-label*="envelope"]');
  assertStep('Envelope is present', (await envelopeBtn.count()) > 0);

  await envelopeBtn.click({ force: true });
  // Wait for 3D flap & letter ejection & transition
  await page.waitForTimeout(1600);

  // Check that main content is now visible
  const mainTitle = page.locator('h1');
  await mainTitle.waitFor({ state: 'visible', timeout: 5000 });
  const titleText = await mainTitle.textContent();
  assertStep('Stage transition into Bento experience', titleText.includes('Maya'));

  // Wait for staggered lines in apology note to complete
  await page.waitForTimeout(900);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-2-opened.png') });
  console.log('Saved screenshot: desktop-2-opened.png');

  // Test Anger Slider: iterate through levels 1 to 5
  console.log('Testing Anger-o-Meter stepped slider...');
  for (let lvl = 1; lvl <= 5; lvl++) {
    const lvlBtn = page.locator(`button[aria-label="Set anger level to ${lvl}"]`);
    await lvlBtn.click();
    await page.waitForTimeout(150);
    const slider = page.locator('div[role="slider"]');
    const valuenow = await slider.getAttribute('aria-valuenow');
    const valuetext = await slider.getAttribute('aria-valuetext');
    assertStep(`Slider level ${lvl} updated`, valuenow === String(lvl), `label: ${valuetext}`);
  }
  await page.locator('div[role="slider"]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-3-anger-lvl5.png') });
  console.log('Saved screenshot: desktop-3-anger-lvl5.png');

  // Test Scratch Card Canvas with pointer dragging
  console.log('Testing Canvas Scratch Card interaction...');
  const canvas = page.locator('canvas');
  if ((await canvas.count()) > 0) {
    const box = await canvas.boundingBox();
    if (box) {
      // Simulate multiple zig-zag scratch strokes
      for (let y = box.y + 20; y < box.y + box.height - 20; y += 15) {
        await page.mouse.move(box.x + 20, y);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width - 20, y, { steps: 8 });
        await page.mouse.up();
        await page.waitForTimeout(30);
      }
    }
  }
  // Wait a bit or click quick reveal if not yet past threshold
  await page.waitForTimeout(400);
  const revealBtn = page.locator('button:has-text("Quick Reveal")');
  if (await revealBtn.isVisible()) {
    await revealBtn.click();
  }
  await page.waitForTimeout(400);
  const secretRevealed = await page.locator('text=Truth Uncovered').isVisible();
  assertStep('Scratch card message revealed', secretRevealed);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-4-scratch-revealed.png') });
  console.log('Saved screenshot: desktop-4-scratch-revealed.png');

  // Test 3 Bribe Coupons
  console.log('Testing 3 Bribe Coupons...');
  const couponCards = page.locator('div[aria-label*="coupon"]');
  const count = await couponCards.count();
  assertStep('Found 3 bribe coupon vouchers', count === 3);

  // Click 1st coupon
  await couponCards.nth(0).click();
  await page.waitForTimeout(200);
  let claimedText = await page.locator('text=bribes accepted').textContent();
  assertStep('1st coupon claimed', claimedText.includes('1/3'));

  // Click 2nd coupon
  await couponCards.nth(1).click();
  await page.waitForTimeout(200);
  claimedText = await page.locator('text=bribes accepted').textContent();
  assertStep('2nd coupon claimed', claimedText.includes('2/3'));

  // Click 3rd coupon
  await couponCards.nth(2).click();
  await page.waitForTimeout(200);
  claimedText = await page.locator('text=bribes accepted').textContent();
  assertStep('3rd coupon claimed', claimedText.includes('3/3'));

  // Toggle 2nd coupon back off
  await couponCards.nth(1).click();
  await page.waitForTimeout(200);
  claimedText = await page.locator('text=bribes accepted').textContent();
  assertStep('Coupon toggled back off', claimedText.includes('2/3'));

  // Toggle it back on
  await couponCards.nth(1).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-5-coupons-claimed.png') });
  console.log('Saved screenshot: desktop-5-coupons-claimed.png');

  // Test "No" Button Dodging on Desktop (hover / pointer enter at least 12 times)
  console.log('Testing "No" button dodging logic (at least 12 attempts)...');
  const noBtn = page.locator('button[aria-label*="Refusal button"]');
  const yesBtn = page.locator('[data-testid="yes-button"]');

  await noBtn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  async function getDesktopBoundingRect() {
    return await noBtn.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
        x: r.x,
        y: r.y,
      };
    });
  }

  for (let i = 0; i < 14; i++) {
    if (await noBtn.isDisabled()) {
      console.log(`No button disabled/broken at attempt ${i + 1}`);
      break;
    }
    const rect = await getDesktopBoundingRect();
    if (rect) {
      // Move away first so entering fires pointerenter
      await page.mouse.move(10, 10);
      await page.waitForTimeout(60);
      await page.mouse.move(rect.left + rect.width / 2, rect.top + rect.height / 2);
      await page.waitForTimeout(250);

      const newRect = await getDesktopBoundingRect();
      if (newRect) {
        const isClamped =
          newRect.left >= 0 &&
          newRect.right <= 1440 &&
          newRect.top >= 0 &&
          newRect.bottom <= 900;
        assertStep(
          `Desktop dodge #${i + 1} strictly within viewport`,
          isClamped,
          `x: ${Math.round(newRect.left)}, y: ${Math.round(newRect.top)}`
        );
      }
    }
  }

  // Verify No button text on final broken state
  const noBtnText = await noBtn.textContent();
  assertStep('No button cycled to broken state', noBtnText.includes('Button broken, try the other one'));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-6-no-dodge.png') });
  console.log('Saved screenshot: desktop-6-no-dodge.png');

  // Click Yes Button
  console.log('Clicking "Yes" button...');
  await yesBtn.click({ force: true });
  await page.waitForTimeout(1000);

  // Verify Certificate
  const certTitle = page.locator('h2:has-text("Certificate of Full Forgiveness")');
  assertStep('Forgiveness certificate rendered', (await certTitle.count()) > 0);

  // Verify runtime date formatted
  const certDate = page.locator('text=Granted On:');
  const dateText = await certDate.textContent();
  const currentYear = new Date().getFullYear();
  assertStep('Certificate includes current year and date', dateText.includes(String(currentYear)));

  // Test Copy Forgiveness Text
  const copyBtn = page.locator('button:has-text("Copy Forgiveness Text")');
  await copyBtn.click();
  await page.waitForTimeout(300);
  const toastVisible = await page.locator('text=Copied message to clipboard').isVisible();
  assertStep('Copy text toast appears', toastVisible);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'desktop-7-certificate-forgiven.png') });
  console.log('Saved screenshot: desktop-7-certificate-forgiven.png');

  // Test Replay button
  const replayBtn = page.locator('button:has-text("Start Over")');
  await replayBtn.click();
  await page.waitForTimeout(600);
  const envelopeAgain = await page.locator('div[role="button"][aria-label*="envelope"]').isVisible();
  assertStep('Replay button returns to envelope stage', envelopeAgain);

  await contextDesktop.close();
  report.desktopPassed = true;

  // ==========================================
  // 2. MOBILE TEST (390 x 844)
  // ==========================================
  console.log('\n--- 2. Testing Mobile Viewport (390x844 - iPhone 14/15) ---');
  const contextMobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const mobilePage = await contextMobile.newPage();

  await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });

  // Check no horizontal overflow at 390px
  const mobileOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  assertStep('Mobile zero horizontal overflow at 390px', !mobileOverflow);

  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, 'mobile-1-envelope.png') });
  console.log('Saved screenshot: mobile-1-envelope.png');

  // Tap envelope
  const mobileEnvBtn = mobilePage.locator('div[role="button"][aria-label*="envelope"]');
  await mobileEnvBtn.tap({ force: true });
  await mobilePage.waitForTimeout(1600);

  await mobilePage.locator('h1').waitFor({ state: 'visible', timeout: 5000 });
  await mobilePage.waitForTimeout(900);
  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, 'mobile-2-main.png') });
  console.log('Saved screenshot: mobile-2-main.png');

  // Scroll to Forgiveness Stage on mobile
  const mobileNoBtn = mobilePage.locator('button[aria-label*="Refusal button"]');
  await mobileNoBtn.scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(400);

  async function getMobileBoundingRect() {
    return await mobileNoBtn.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
        x: r.x,
        y: r.y,
      };
    });
  }

  for (let i = 0; i < 12; i++) {
    if (await mobileNoBtn.isDisabled()) break;
    const rect = await getMobileBoundingRect();
    if (rect) {
      // Tap at viewport center of the button
      await mobilePage.touchscreen.tap(rect.left + rect.width / 2, rect.top + rect.height / 2);
      await mobilePage.waitForTimeout(250);
      const newRect = await getMobileBoundingRect();
      if (newRect) {
        const isClamped =
          newRect.left >= 0 &&
          newRect.right <= 390 &&
          newRect.top >= 0 &&
          newRect.bottom <= 844;
        assertStep(
          `Mobile dodge #${i + 1} clamped inside 390x844`,
          isClamped,
          `left: ${Math.round(newRect.left)}, top: ${Math.round(newRect.top)}`
        );
      }
    }
  }

  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, 'mobile-3-no-dodge.png') });
  console.log('Saved screenshot: mobile-3-no-dodge.png');

  // Tap Yes on mobile
  const mobileYesBtn = mobilePage.locator('[data-testid="yes-button"]');
  await mobileYesBtn.tap({ force: true });
  await mobilePage.waitForTimeout(800);

  // Check certificate on mobile
  const certVisibleMobile = await mobilePage.locator('h2:has-text("Certificate of Full Forgiveness")').isVisible();
  assertStep('Mobile certificate visible', certVisibleMobile);

  const mobilePostCertOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  assertStep('Zero overflow after forgiveness certificate on mobile', !mobilePostCertOverflow);

  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, 'mobile-4-certificate.png') });
  console.log('Saved screenshot: mobile-4-certificate.png');

  await contextMobile.close();
  report.mobilePassed = true;

  // ==========================================
  // 3. NARROW VIEWPORT (320px) & LANDSCAPE
  // ==========================================
  console.log('\n--- 3. Testing 320px Ultra-narrow Screen & Landscape ---');
  const contextNarrow = await browser.newContext({
    viewport: { width: 320, height: 600 },
  });
  const narrowPage = await contextNarrow.newPage();
  await narrowPage.goto(BASE_URL, { waitUntil: 'networkidle' });

  const narrowOverflow = await narrowPage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  assertStep('320px narrow zero horizontal overflow', !narrowOverflow);

  await narrowPage.screenshot({ path: path.join(ARTIFACT_DIR, 'narrow-320px-test.png') });
  console.log('Saved screenshot: narrow-320px-test.png');
  await contextNarrow.close();
  report.narrowPassed = true;

  await browser.close();

  // Print final summary
  console.log('\n==========================================');
  console.log('🎉 ALL BROWSER VERIFICATION TESTS PASSED! 🎉');
  console.log(`Total tests run: ${report.tests.length}`);
  console.log(`Console errors: ${report.consoleErrors.length}`);
  console.log('==========================================\n');

  return report;
}

runVerification()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Test execution failed:', err);
    process.exit(1);
  });
