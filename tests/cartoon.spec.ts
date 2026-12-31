import { test, expect } from '@playwright/test';
import catalogue from '../catalogue.json' with { type: 'json' };

const cartoons = catalogue.filter((d) => d.family === 'Cartoon & illustration');
test('Cartoon family, inspector, source prompt and phone comparison', async ({ page }) => {
  await page.goto('/?q=cartoony');
  await expect(page.locator('.g-card')).toHaveCount(12);
  await page.getByRole('button', { name: /Cartoon & illustration/ }).click();
  await page.reload();
  await expect(page.locator('.g-card')).toHaveCount(12);
  await page.getByRole('link', { name: 'Inspect Soda Pop' }).click();
  await page.getByRole('button', { name: 'Use this design', exact: true }).click();
  await expect(page.locator('#prompt')).not.toHaveValue(/undefined/);
  await page.goto('/compare?ids=101,111');
  await page.getByRole('button', { name: 'Phone', exact: true }).click();
  await expect(page.locator('.g-compare-image.phone :is(iframe,img)')).toHaveCount(2);
});

test('Cartoon shops, visits and show passes retain selections', async ({ page }) => {
  const visit = (id: string) => page.goto(cartoons.find((d) => d.id === id)!.entryRoute);
  const click = (name: RegExp) => page.getByRole('button', { name }).click();
  await visit('101');
  await click(/Build a six/);
  for (let i = 0; i < 6; i++) await click(/Add Sunny/);
  await expect(page.getByRole('button', { name: /Add Lime/ })).toBeDisabled();
  await click(/Review bag/);
  await page.reload();
  await expect(page.getByRole('status')).toContainText('$18');
  await visit('103');
  await click(/Book.*42/);
  await click(/2 pm/);
  await expect(page.locator('h2').first()).toContainText('The tidy at 2 pm');
  await click(/Cancel visit/);
  await expect(page.locator('main')).toContainText('No appointment');
  await visit('105');
  await click(/Star Ink/);
  await click(/MY LINE/);
  await expect(page.locator('article')).toContainText('Ink attack');
  await visit('107');
  await click(/^Pink moon$/);
  await click(/Choose seats/);
  await click(/A1/);
  await click(/View pass/);
  await expect(page.locator('article')).toContainText('A1');
  await visit('108');
  await click(/Bluebird/);
  await page.getByRole('checkbox').check();
  await click(/Add plate/);
  await expect(page.locator('article')).toContainText('Total · $10');
});

test('Cartoon field guides, keepsakes and reading progress', async ({ page }) => {
  const visit = (id: string) => page.goto(cartoons.find((d) => d.id === id)!.entryRoute);
  const click = (name: RegExp) => page.getByRole('button', { name }).click();
  await visit('102');
  await click(/60 m/);
  await click(/Log sighting/);
  await click(/Dive log/);
  await expect(page.locator('article')).toContainText('Mint veil');
  await visit('104');
  await click(/Fern Hollow$/);
  await click(/Route notes/);
  await click(/Claim badge/);
  await click(/BADGES/);
  await expect(page.locator('section')).toContainText('Fern Hollow');
  await visit('106');
  await page.getByLabel('Message').fill('Meet me at the lighthouse');
  await click(/Preview postcard/);
  await click(/File a copy/);
  await page.reload();
  await expect(page.locator('article')).toContainText('lighthouse');
  await visit('109');
  await click(/Pond snail/);
  await click(/spotted it/);
  await click(/Sighting book/);
  await expect(page.locator('section button:not(.muted)')).toHaveCount(1);
  await visit('110');
  await click(/Mint/);
  await click(/Name it/);
  await page.getByLabel('Name tag').fill('Waffle');
  await click(/Put on shelf/);
  await expect(page.locator('figcaption')).toContainText('Waffle');
  await visit('111');
  await click(/Begin the story/);
  await click(/Next/);
  await click(/Bookmark/);
  await page.reload();
  await expect(page.locator('footer')).toContainText('An unexpected guest');
  await visit('112');
  await click(/Reveal English/);
  await expect(page.locator('h1')).toHaveText('Hello!');
  await click(/03 Quiz/);
  for (const answer of [
    'How are you?',
    'Hello!',
    'See you later',
    'Thank you',
    'Good morning',
    'Please',
  ]) {
    await page.getByRole('button', { name: answer, exact: true }).click();
    await click(/Continue/);
  }
  await expect(page.locator('h1')).toHaveText('6 / 6');
});
