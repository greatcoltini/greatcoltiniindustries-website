import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const routes = [
  '/',
  '/projects/spin-and-delve/',
  '/projects/spin-and-delve/privacy/',
  '/projects/the-last-dry-house/',
  '/projects/kingdom-td/',
  '/projects/lone-survivors/',
  '/devlog/',
  '/projects/boulderlog/',
  '/projects/shelf-and-score/',
  '/projects/deconstructor/',
  '/projects/meccha-swiftbroom/',
];
for (const width of [320, 390, 768, 1024, 1440]) {
  test(`responsive pages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        route,
      ).toBe(true);
      await expect(
        page.getByRole('navigation', { name: 'Main navigation' }),
      ).toBeVisible();
      for (const name of ['Games', 'Apps', 'Mods', 'About'])
        await expect(
          page
            .getByRole('navigation', { name: 'Main navigation' })
            .getByRole('link', { name, exact: true }),
        ).toBeVisible();
      const broken = await page
        .locator('img')
        .evaluateAll(
          (images) =>
            images.filter(
              (i) =>
                i instanceof HTMLImageElement &&
                i.complete &&
                i.naturalWidth === 0,
            ).length,
        );
      expect(broken, route).toBe(0);
    }
  });
}
test('automated accessibility', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations, route).toEqual([]);
  }
});
test('keyboard navigation and browser history', async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName === 'webkit' && process.platform === 'win32',
    'Windows headless WebKit reports document.hasFocus() false; validate keyboard traversal on Linux CI.',
  );
  await page.goto('/');
  await page.bringToFront();
  await page.keyboard.press('Tab');
  await expect(
    page.getByText('Skip to content', { exact: true }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Apps', exact: true })
    .click();
  await expect(page).toHaveURL(/\/#apps$/);
  await expect(page.locator('[aria-current="location"]')).toHaveText('Apps');
  await page.goBack();
  await expect(page).toHaveURL(/\/#main$/);
});
test('works without JavaScript and with reduced motion', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4321/');
  // Page content only; the closed dev log panel also links to changelog entries.
  // Links into a page's sections, like Kingdom TD's road to launch, count as that page.
  const projectLinks = await page
    .locator('main a[href^="/projects/"]')
    .evaluateAll((links) => [
      ...new Set(links.map((link) => link.getAttribute('href')!.split('#')[0])),
    ]);
  expect(projectLinks).toHaveLength(16);
  expect(projectLinks).toEqual(
    expect.arrayContaining([
      '/projects/meccha-mcjannek-station/',
      '/projects/meccha-swiftbroom/',
      '/projects/dvergr-reclaimer/',
    ]),
  );
  for (const name of ['Games', 'Apps', 'Mods', 'About']) {
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp('#' + name.toLowerCase() + '$'));
    await expect(page.locator('#' + name.toLowerCase())).toBeVisible();
  }
  await page
    .getByRole('link', {
      name: 'Explore Kingdom TD: Draft Your Demise',
      exact: true,
    })
    .click();
  // The hero action; the page also ends with it.
  await expect(
    page.getByRole('link', { name: 'Wishlist on Steam' }).first(),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Development', exact: true }).click();
  await expect(page).toHaveURL(/#development$/);
  await page.getByText('Watch gameplay trailer', { exact: true }).click();
  await expect(
    page.getByRole('link', { name: 'Open the gameplay trailer' }),
  ).toHaveAttribute('href', '/media/kingdom-td-gameplay.mp4');
  await page.goto('http://127.0.0.1:4321/about/');
  await expect(page).toHaveURL(/\/#about$/);
  await expect(
    page.getByRole('link', { name: 'coltonmdonk@gmail.com' }),
  ).toHaveAttribute('href', 'mailto:coltonmdonk@gmail.com');
  await context.close();
});
test('200% text and landscape do not overflow', async ({ page }) => {
  for (const width of [390, 844, 1440]) {
    await page.setViewportSize({ width, height: 390 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => {
        const sizes = [...document.querySelectorAll<HTMLElement>('body *')].map(
          (el) => ({ el, size: parseFloat(getComputedStyle(el).fontSize) }),
        );
        sizes.forEach(({ el, size }) => (el.style.fontSize = `${size * 2}px`));
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route} ${width}: ${await page.locator('body *').evaluateAll((els) =>
          els
            .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
            .map((el) => el.tagName + '.' + el.className)
            .join(', '),
        )}`,
      ).toBe(true);
    }
  }
});
test('trailer loads only on request', async ({ page }) => {
  const media: string[] = [];
  page.on('request', (r) => {
    if (r.url().endsWith('.mp4')) media.push(r.url());
  });
  await page.goto('/projects/kingdom-td/');
  await expect(page.locator('video')).toBeHidden();
  expect(media).toEqual([]);
  await page.getByText('Watch gameplay trailer', { exact: true }).click();
  await expect(page.locator('video')).toBeVisible();
  await expect(page.locator('video')).toHaveAttribute(
    'src',
    '/media/kingdom-td-gameplay.mp4',
  );
  await expect(page.locator('video')).not.toHaveAttribute('autoplay');
});

test('mod groups use the requested popularity order', async ({ page }) => {
  await page.goto('/');
  const order = ['Meccha Chameleon', 'R.E.P.O.', 'Valheim', 'Necesse'];
  expect(await page.locator('.game-heading').allTextContents()).toEqual(
    order.map((name) => expect.stringContaining(name)),
  );
  expect(
    await page
      .getByRole('navigation', { name: 'Browse mods by game' })
      .getByRole('link')
      .allTextContents(),
  ).toEqual(order);
  // Logos are headings only; each game's store page is a separate text link.
  await expect(page.locator('.game-heading a')).toHaveCount(0);
  await expect(page.locator('.steam-link')).toContainText(
    order.map((name) => `${name} on Steam`),
  );
});

test('former section pages redirect to the home page sections', async ({
  browser,
}) => {
  // Meta-refresh redirects also work without JavaScript.
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const section of ['games', 'apps', 'mods', 'about']) {
    await page.goto(`http://127.0.0.1:4321/${section}/`);
    await expect(page).toHaveURL(new RegExp(`/#${section}$`));
    await expect(page.locator(`#${section}`)).toBeVisible();
  }
  await context.close();
});

test('project pages link onward and back to their home section', async ({
  page,
}) => {
  await page.goto('/projects/necesse-power/');
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
  await expect(breadcrumb.getByRole('link', { name: 'Home' })).toHaveAttribute(
    'href',
    '/',
  );
  await expect(breadcrumb.getByRole('link', { name: 'Mods' })).toHaveAttribute(
    'href',
    '/#mods',
  );
  const onward = page.getByRole('region', { name: 'More Necesse mods' });
  await expect(onward.getByRole('link')).toHaveCount(3);
  await expect(
    page.locator('.development-notes a[href="/projects/deconstructor/"]'),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Back to mods' }),
  ).toHaveAttribute('href', '/#mods');
  await page.goto('/projects/minecraft-enderman/');
  await expect(
    page.getByRole('region', { name: 'More mods' }).getByRole('link'),
  ).toHaveCount(3);
});

test('back to top returns to the top at every width', async ({ page }) => {
  // The header is sticky on wide screens, so this catches a target that is always in view.
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/projects/kingdom-td/']) {
      await page.goto(route);
      // The site scrolls smoothly, so jump instantly and let the page settle; clicking
      // mid-animation lets the downward scroll win on Linux WebKit.
      await page.evaluate(() =>
        scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: 'instant',
        }),
      );
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              scrollY + innerHeight >=
              document.documentElement.scrollHeight - 1,
          ),
        )
        .toBe(true);
      await page.getByRole('link', { name: 'Back to top' }).click();
      await expect
        .poll(() => page.evaluate(() => scrollY), `${route} at ${width}`)
        .toBe(0);
    }
  }
});

test('buttons show a visible focus outline', async ({ page, browserName }) => {
  test.skip(
    browserName === 'webkit' && process.platform === 'win32',
    'Windows headless WebKit does not dispatch keyboard focus; covered on Linux CI.',
  );
  await page.goto('/');
  const button = page.getByRole('link', { name: 'Explore my projects' });
  await button.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  const [outline, background] = await button.evaluate((el) => [
    getComputedStyle(el).outlineColor,
    getComputedStyle(document.body).backgroundColor,
  ]);
  expect(outline).not.toBe(background);
  expect(outline).not.toBe('rgb(255, 255, 255)');
});

test('games in development lead the games section', async ({ page }) => {
  await page.goto('/');
  const games = page.locator('#games');
  const features = games.locator('.game-feature');
  await expect(features.locator('h3')).toHaveText([
    'Spin & Delve',
    'The Last Dry House',
    'Kingdom TD',
    'Lone Survivors',
  ]);
  await expect(features.locator('.corner-number')).toHaveText([
    '01',
    '02',
    '03',
    '04',
  ]);
  // The collage in the hero shows the same two games, with the same numbers.
  const front = page.locator('.collage-front');
  const back = page.locator('.collage-back');
  await expect(front).toHaveAttribute('href', '/projects/spin-and-delve/');
  await expect(front.locator('.collage-label')).toContainText(
    '01 / SPIN & DELVE',
  );
  await expect(back).toHaveAttribute('href', '/projects/the-last-dry-house/');
  await expect(back.locator('.collage-label')).toContainText(
    '02 / THE LAST DRY HOUSE',
  );
  await expect(
    page.locator('.project-collage a[href*="kingdom-td"]'),
  ).toHaveCount(0);
  await expect(
    page.locator('.project-collage a[href*="lone-survivors"]'),
  ).toHaveCount(0);
  // Each feature has its own artwork and leads to its project page.
  for (const [index, slug] of [
    'spin-and-delve',
    'the-last-dry-house',
  ].entries()) {
    const feature = features.nth(index);
    await expect(feature.locator('.game-visual')).toHaveAttribute(
      'href',
      `/projects/${slug}/`,
    );
    const art = feature.locator('.game-visual img');
    await art.scrollIntoViewIfNeeded();
    await expect
      .poll(() => art.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  // Spin & Delve has no public store page yet, so it offers no store action.
  await expect(
    features.nth(0).locator('.feature-actions a.button'),
  ).toHaveCount(0);
  await expect(features.nth(0)).toContainText('Coming soon');
  await expect(
    features.nth(1).getByRole('link', { name: 'Wishlist on Steam' }),
  ).toHaveAttribute('href', /store\.steampowered\.com\/app\/5462010\//);
  // Both have project pages now, so the list of games without one is empty and hidden.
  await expect(games.locator('.in-progress')).toHaveCount(0);

  await page.goto('/projects/spin-and-delve/');
  await expect(page.locator('h1')).toHaveText('Spin & Delve');
  await expect(page.locator('.closing-cta')).toHaveCount(0);
  await page.goto('/projects/the-last-dry-house/');
  await expect(
    page
      .locator('.closing-cta')
      .getByRole('link', { name: /Wishlist on Steam/ }),
  ).toHaveAttribute('href', /store\.steampowered\.com\/app\/5462010\//);
});
