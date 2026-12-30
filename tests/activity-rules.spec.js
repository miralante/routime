// The two rules of Routime's activities: a hint on every miss and never the answer,
// and one star for a finished round, never for an answer. The daily check-in of
// «Emotions» has no round: its star is one a day.
const { test, expect } = require('./playwright.js');

const stars = (page, tool) => page.evaluate((id) => window.App.storage.get(id).stars || 0, tool);

test('every miss gives a hint, the answer is not marked, the finished round gives one star', async ({ page }) => {
  await page.goto('tools/riddles/');
  const understood = page.locator('#explanationWrap .btn-got-it');
  const hint = page.locator('#explanation');

  // Seven riddles; only the first one is missed (twice), so it comes back once at the end.
  for (let turn = 0; turn < 8; turn++) {
    const item = await page.evaluate(() => {
      const bank = window.eval('DATA')[window.App.i18n.locale()] || window.eval('DATA').es;
      const text = document.querySelector('#textQuestion').textContent;
      const found = bank.find((entry) => entry.text === text);
      return { right: found.options[found.correct], options: found.options,
        hints: found.hints, explanation: found.explanation };
    });
    const option = (text) => page.locator('#options .btn-option', { hasText: text });
    if (turn === 0) {
      for (const wrong of item.options.filter((text) => text !== item.right)) {
        await option(wrong).click();
        await expect(hint).toHaveText('🤔 ' + item.hints[item.options.indexOf(wrong)]);
        await expect(page.locator('#options .btn-option.correct')).toHaveCount(0);
        await understood.click();
      }
    }
    await option(item.right).click();
    await expect(hint).toHaveText(item.explanation);
    expect(await stars(page, 'riddles')).toBe(0);
    await understood.click();
    await page.locator('#btnNext').click();
  }

  // The end screen waits behind the celebration, so it is only checked to be the current one.
  await expect(page.locator('#endScreen')).not.toHaveClass(/\bhidden\b/);
  expect(await stars(page, 'riddles')).toBe(1);
});

test('the check-in of Emotions gives one star a day, whatever the emotion', async ({ page }) => {
  await page.goto('tools/emotions/');
  const emotion = (index) => page.locator('#emociones .btn-emotion').nth(index);

  await emotion(0).click();
  await expect(page.locator('#stars')).toContainText('1');
  await page.locator('#btnBackSelection').click();
  await emotion(1).click();
  expect(await stars(page, 'emociones')).toBe(1);
});

test('the header counts the stars already earned in Good manners and Education norms', async ({ page }) => {
  await page.addInitScript(() => {
    for (const tool of ['good-manners', 'education-norms']) {
      window.localStorage.setItem('routime:' + tool, JSON.stringify({ stars: 2 }));
    }
  });
  for (const tool of ['good-manners', 'education-norms']) {
    await page.goto(`tools/${tool}/`);
    await expect(page.locator('#stars')).toContainText('2');
  }
});
