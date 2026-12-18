const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage({viewport: {width: 1440, height: 900}});
    await page.goto('http://127.0.0.1:5173');
    await page.getByRole('button', {name: 'About Us', exact: true}).click();
    assert.ok(await page.locator('.local-pop a').count());
    await page.keyboard.press('Escape');
    assert.match(await page.locator('.dh-hero h1').innerText(), /Compassion in Action/);
    await page.locator('.dh-hero').getByRole('link', {name: 'Apply Now'}).click();
    assert.ok(await page.locator('[data-application-form]').isVisible());
    assert.equal(await page.locator('[name=programme] option').count(), 3);
    await page.goto('http://127.0.0.1:5173');
    await page.setViewportSize({width: 390, height: 844});
    assert.ok(await page.getByRole('button', {name: 'Slide 2', exact: true}).isVisible());
    await page.goto('http://127.0.0.1:5173/faq');
    await page.locator('p-accordion-header').first().click();
    assert.equal(await page.locator('p-accordion-header').first().getAttribute('aria-expanded'), 'true');
    console.log('Smoke tests passed');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
