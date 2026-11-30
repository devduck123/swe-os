import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync, readFileSync } from 'node:fs';

const pages = [
  '/',
  '/guides/',
  '/guides/timeouts-retries-idempotency/',
  '/concerns/',
  '/principles/',
  '/skills/',
  '/skills/build-feature/',
  '/no-such-page/',
];

for (const scheme of ['light', 'dark'] as const) {
  test(`pages render accessibly without sideways scrolling (${scheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    for (const path of pages) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        path,
      ).toBe(true);
      const a11y = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(a11y.violations, path).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test('landing: skip link, the misses, and copy prompt work from the keyboard', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();

  // Each row is a real miss from a stop, linking to that stop.
  const row = page.getByRole('link', {
    name: /A timeout doesn.t mean it failed/,
  });
  await expect(row).toHaveAttribute(
    'href',
    '/guides/timeouts-retries-idempotency/',
  );

  await expect(page.locator('[data-origin]')).toContainText(
    '/skills/README.md',
  );

  // The ways to point an agent here are tabs, and arrow keys move between them.
  await page.getByRole('tab', { name: 'Quick' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Local copy' })).toBeFocused();
  await expect(page.getByRole('tab', { name: 'Local copy' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(
    page.getByRole('tabpanel', { name: 'Local copy' }),
  ).toBeVisible();

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy the clone command' }).click();
  await expect(page.locator('[data-copy-status]')).toHaveText(
    'Copied to your clipboard.',
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'git clone https://github.com/devduck123/swe-os ~/swe-os',
  );
});

test('every page offers its raw Markdown, and agents get an index', async ({
  page,
  request,
}) => {
  await page.goto('/concerns/security/');
  const raw = page.getByRole('link', { name: 'view as Markdown' });
  await expect(raw).toHaveAttribute('href', '/core/concerns/security.md');
  const markdown = await (
    await request.get('/core/concerns/security.md')
  ).text();
  expect(markdown).toContain('## Minimum bar');
  const skill = await (
    await request.get('/skills/build-feature/SKILL.md')
  ).text();
  expect(skill).toContain('name: build-feature');
  const index = await (await request.get('/llms.txt')).text();
  expect(index).toContain('/skills/README.md');
  expect(index).toContain('/core/guides/timeouts-retries-idempotency.md');
});

test('docs navigation and search work', async ({ page, isMobile }) => {
  await page.goto('/principles/');
  if (isMobile)
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.getByRole('link', { name: 'Build a feature' }).first().click();
  await expect(page).toHaveURL(/\/skills\/build-feature\//);
  if (isMobile) {
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    if ((await menu.getAttribute('aria-expanded')) === 'true')
      await menu.click();
  }
  await page.getByRole('button', { name: 'Search' }).click();
  await page
    .getByRole('textbox', { name: 'Search', exact: true })
    .fill('idempotency');
  await expect(page.locator('.pagefind-ui__result-link').first()).toBeVisible();
});

test('landing reflows at 320px, and nothing moves past five seconds', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  // Everything moving on its own stops within five seconds, so the page needs no pause
  // control (WCAG 2.2.2).
  const timings = await page.evaluate(() =>
    document
      .getAnimations()
      .map((a) => Number(a.effect?.getComputedTiming().endTime)),
  );
  expect(timings.length).toBeGreaterThan(0);
  expect(timings.filter((end) => !(end <= 5000))).toEqual([]);
});

test("a stop shows Tommy's note and a duck that hands you the prompt", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/guides/timeouts-retries-idempotency/');
  await expect(page.locator('.stop-eyebrow')).toHaveText(
    /Design · stop 7 of \d+/,
  );
  // Tommy has reviewed this stop, so it carries no draft note.
  await expect(page.locator('.page-meta__status')).toHaveCount(0);

  const note = page.locator('.stop-note');
  await expect(note).toContainText('How I do it:');
  await expect(note).toContainText('a timeout on every outside call');

  const ask = page.locator('.stop-ask');
  await expect(ask.locator('svg.duck')).toBeVisible();
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  const copy = ask.getByRole('button', { name: /Copy/ });
  await copy.focus();
  await page.keyboard.press('Enter');
  await expect(ask.getByRole('status')).toHaveText(
    'Copied. Paste it to your agent.',
  );
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(
    'What happens in this app if a call to another service never answers, or runs twice?',
  );
});

test('a missing page says so, with a lost duck and a way back', async ({
  page,
}) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('svg.duck[data-pose="lost"]')).toBeVisible();
  await page.getByRole('link', { name: 'Back to the track' }).click();
  await expect(page).toHaveURL(/\/guides\/$/);
});

test('a stop Tommy has not reviewed says so', async ({ page }) => {
  // Pick whichever stop is still a draft, so this keeps working as reviews land.
  const draft = readdirSync('core/guides').find((file) =>
    /^status: draft$/m.test(readFileSync(`core/guides/${file}`, 'utf8')),
  );
  test.skip(!draft, 'every stop has been reviewed');
  await page.goto(`/guides/${draft!.replace(/\.md$/, '')}/`);
  await expect(page.locator('.page-meta__status summary')).toHaveText(
    /Draft · not reviewed by Tommy yet/,
  );
});

test('the track map remembers the stops you read, until you reset it', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/guides/simple-first/');
  await page.goto('/recipes/side-project-stack/');
  await page.goto('/guides/');

  const progress = page.locator('[data-track-progress]');
  await expect(progress.getByText('2 of 27 read')).toBeVisible();
  const read = page.locator('.track-stop[data-read]');
  await expect(read).toHaveCount(2);
  await expect(read.getByRole('link')).toHaveText([
    'Simple first',
    'The side-project stack',
  ]);
  // Screen readers hear it too.
  await expect(read.first()).toContainText('(read)');

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(read).toHaveCount(0);
  await expect(
    progress.getByRole('link', { name: 'Start at stop 1' }),
  ).toBeFocused();
  await page.reload();
  await expect(progress.getByText('of 27 read')).toBeHidden();
  await expect(
    progress.getByRole('link', { name: 'Start at stop 1' }),
  ).toBeVisible();
  await expect(read).toHaveCount(0);
});

// Fraunces uses font-display: optional, so without a preload a cold visit paints the fallback and
// keeps it. That shipped once: stop titles in Times New Roman.
test('a stop title renders in the site serif on a cold first visit', async ({
  page,
  context,
}) => {
  await page.goto('/guides/timeouts-retries-idempotency/');
  await page.waitForLoadState('load');
  const cdp = await context.newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  const { nodeId } = await cdp.send('DOM.querySelector', {
    nodeId: root.nodeId,
    selector: 'h1',
  });
  const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
  // The variable font names itself Fraunces SuperSoft.
  for (const { familyName } of fonts) expect(familyName).toMatch(/^Fraunces\b/);
  expect(fonts.length).toBeGreaterThan(0);
});

test('the social card still shows the landing headline', async ({ page }) => {
  // public/og.png is a screenshot of the hero, and ogImageAlt describes it. Change the headline
  // and this fails: retake the card and update the alt text together.
  const { ogImageAlt } = await import('../../src/lib/share.mjs');
  await page.goto('/');
  const headline = (await page.locator('h1').innerText()).replace(/\s+/g, ' ');
  expect(ogImageAlt).toContain(headline.trim());
});

test('the prompts on the landing page match the README', async ({ page }) => {
  const readme = readFileSync('README.md', 'utf8').replace(/\s+/g, ' ');
  const site = 'https://tommy-swe-os.vercel.app';
  await page.goto('/');
  const origin = new URL(page.url()).origin;
  const prompts = await page.locator('[data-prompt]').allTextContents();
  expect(prompts.length).toBeGreaterThan(3);
  for (const prompt of prompts) {
    const text = prompt.replace(/\s+/g, ' ').trim().replace(origin, site);
    expect(readme, text).toContain(text);
  }
});
