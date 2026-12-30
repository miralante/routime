'use strict';
/* App-owned checks for the shared UI crawler (scripts/browser/ui-smoke.js, the suite canon in
   apptonomia). This file belongs to routime: it is not synced, and holds only what routime does.
   The crawler calls the functions below; see apptonomia/doc for the contract. */
module.exports = function (h) {
  const { NAV_TIMEOUT, SETTLE_MS, assert, waitForApp, resetFromDrawer, exerciseActivityApp } = h;
/* Routime: the menu footer links "Sobre la app" (about/) right before
   the legal notice. About pages describe the app and show no achievements
   (suite template, see doc/en/technical.md §8.5). The shared chrome paints
   the footer with "Sobre la app" and the legal notice; the settings link
   is not in the footer, so it is only checked when the app has one. */
async function exerciseRoutimeAboutPage(browser, baseUrl) {
  const context = await browser.newContext({
    locale: 'es-ES', serviceWorkers: 'block', viewport: { width: 375, height: 800 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.addInitScript(() => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.clear();
      localStorage.setItem('routime:locale', 'es');
      localStorage.setItem('routime:parejas', JSON.stringify({ stars: 2 }));
      localStorage.setItem('routime:rutinas', JSON.stringify({ stars: 1 }));
      localStorage.setItem('routime:activity-days', JSON.stringify(['2026-01-01', '2026-01-02', '2026-01-03']));
    });
    await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
    const footerLinks = page.locator('footer[data-suite-footer] a');
    await footerLinks.first().waitFor({ state: 'attached', timeout: NAV_TIMEOUT });
    const hrefs = await footerLinks.evaluateAll(links => links.map(a => a.getAttribute('href')));
    const aboutAt = hrefs.findIndex(h => h && h.endsWith('about/'));
    const configAt = hrefs.findIndex(h => h && h.endsWith('config/'));
    // The shared footer no longer links to the portal (commit 87bf9d9): it starts with "Sobre la app".
    /* The shared footer starts with "Sobre la app" (about/). The link to
       "Configuración" is no longer painted by the shared chrome (only the footer
       with about/ and legal/), so it is only checked if present: when
       it appears, it must come after "Sobre la app". */
    assert.ok(aboutAt === 0,
      'The shared footer must link to "Sobre la app" first');
    if (configAt >= 0) {
      assert.ok(configAt > aboutAt,
        'The shared footer must link "Configuración" after "Sobre la app"');
    }
    assert.deepEqual(errors, [], 'the menu must not throw errors: ' + errors.join(' | '));
  } finally {
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }
}


async function exerciseRoutimeSafeChat(page) {
  const cards = page.locator('#listChats .chat-card:visible');
  const cardCount = await cards.count();
  const expectedCards = await page.evaluate(() => (DATA[App.i18n.locale()] || DATA.es).scenarios.length);
  assert.equal(cardCount, expectedCards, 'Chat Seguro does not show all its scenarios');
  await cards.first().click({ timeout: 3000 });
  await page.locator('#screenChat:not(.hidden)').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
  let validatedSocraticPause = false;

  for (let round = 0; round < 40; round += 1) {
    if (await page.locator('#reglaFinal:not(.hidden)').count()) {
      assert.match(await page.locator('#reglaText').innerText(), /\S/,
        'Chat Seguro ends without showing the closing rule');
      assert.match(await page.locator('#stars').innerText(), /[1-9]/,
        'Completing a chat must add a star');
      assert.ok(validatedSocraticPause,
        'The smoke did not check the Socratic pause of Chat Seguro');
      return 1;
    }

    /* Each message, and the praise of a safe answer, stays until «Entendido». */
    const gotIt = page.locator('#screenChat .btn-got-it:visible');
    if (await gotIt.count()) {
      await gotIt.first().click({ timeout: 3000 });
      await page.waitForTimeout(300);
      continue;
    }

    const choices = page.locator('#chatOptions .btn-option:visible');
    if (await choices.count()) {
      const answers = await page.evaluate(() => {
        const locale = App.i18n.locale();
        const data = DATA[locale] || DATA.es;
        const alias = document.querySelector('#chatAlias').textContent;
        const group = data.scenarios.find(item => item.variants.some(v => v.contact === alias));
        const variant = group && group.variants.find(v => v.contact === alias);
        const incoming = document.querySelectorAll('#chatMessages .bubble.them');
        const lastMessage = incoming.length ? incoming[incoming.length - 1].textContent : '';
        if (!variant) return '';
        let messageIndex = -1;
        variant.steps.forEach((step, index) => {
          if (step.type === 'msg' && step.text === lastMessage) messageIndex = index;
        });
        const choice = variant.steps.slice(messageIndex + 1).find(step => step.type === 'eleccion');
        const safe = choice && choice.options.find(option => option.safe);
        const wrong = choice && choice.options.find(option => !option.safe);
        return { safe: safe ? safe.text : '', wrong: wrong ? wrong.text : '' };
      });
      assert.ok(answers.safe, 'The safe answer of the current step was not found');
      if (!validatedSocraticPause && answers.wrong) {
        const wrongButton = page.locator('#chatOptions .btn-option:visible').filter({ hasText: answers.wrong });
        const safeButton = page.locator('#chatOptions .btn-option:visible').filter({ hasText: answers.safe });
        await wrongButton.click({ timeout: 3000 });
        const hintZone = page.locator('#consejo');
        await hintZone.waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
        assert.ok((await page.locator('#consejoText').innerText()).trim(),
          'A failure must show a Socratic hint');
        assert.equal(await page.locator('#chatOptions .btn-option:visible').count(), 0,
          'While the hint is shown, the answers must stay hidden');
        await hintZone.locator('.btn-got-it').click({ timeout: 3000 });
        await hintZone.waitFor({ state: 'hidden', timeout: NAV_TIMEOUT });
        assert.equal(await safeButton.isEnabled(), true,
          '«Entendido» must show and re-enable the safe answer again');
        assert.equal(await wrongButton.isEnabled(), false,
          'The answer already tried must stay blocked');
        validatedSocraticPause = true;
      }
      await page.locator('#chatOptions .btn-option:visible').filter({ hasText: answers.safe })
        .click({ timeout: 3000 });
      await page.waitForTimeout(3600);
      continue;
    }

    const action = page.locator('#chatOptions button:visible').first();
    if (await action.count() && await action.isVisible().catch(() => false)) {
      await action.click({ timeout: 3000 });
      await page.waitForTimeout(1400);
      continue;
    }
    /* The chat's last action can open the closing rule directly:
       then #chatOptions stays empty and no button arrives. It waits for
       whichever happens first: a new button or the closing screen. */
    await Promise.race([
      page.locator('#chatOptions button:visible, #screenChat .btn-got-it:visible').first()
        .waitFor({ state: 'visible', timeout: NAV_TIMEOUT }).catch(() => null),
      page.locator('#reglaFinal:not(.hidden)')
        .waitFor({ state: 'visible', timeout: NAV_TIMEOUT }).catch(() => null),
    ]);
  }

  assert.ok(validatedSocraticPause, 'The smoke did not check the Socratic pause of Chat Seguro');
  assert.fail('Chat Seguro does not complete a scenario up to the final rule');
}

/* Routime activities played to their closing screen. Each entry lists, per round,
   the clicks that open the round from the page's menu (none when it starts by itself). */

/* Keypad activities: the number the child types. A wrong one only gets a hint, so the
   walker needs the right one to finish the round. The emergency number is 112 in every
   country the app covers, so the same digits answer every situation of that activity.
   In «What is left?» the statement names the money and then the price: the answer is
   their difference, typed in cents. */
const ROUTIME_KEYPAD_ANSWERS = {
  'phone-numbers': async () => '112',
  shop: async (page) => {
    const statement = await page.locator('#enunciadoQuiz').innerText();
    const [money, price] = statement.match(/\d+[.,]\d{2}/g).map((amount) => Number(amount.replace(/\D/g, '')));
    return String(money - price);
  },
};


const ROUTIME_ROUNDS = [
  ['riddles', [[]]], ['street', [[]]], ['categories', [[]]], ['comedy-club', [[]]],
  ['doctor-visit', [[]]], ['first-aid-kit', [[]]], ['friends', [[]]], ['self-esteem', [[]]],
  ['resilience', [[]]], ['my-body', [[]]], ['what-first', [[]]], ['what-to-wear', [[]]],
  ['what-do-i-need', [[]]], ['trust-circle', [[]]], ['where-to-store', [[]]],
  ['post-or-not', [[]]], ['sentence', [[]]], ['signs', [[]]], ['times-of-day', [[]]],
  ['healthy-food', [[]]], ['idioms', [[]]], ['double-meaning', [[]]], ['where-is', [[]]],
  ['be-prepared', [['#cardKnowledge']]],
  ['situations', [['#menuLevels .card-tile-activity']]],
  ['emergencies', [['#cardReconocer']]],
  ['social-safety', [['#topicList button']]],
  ['while-help-arrives', [['#cardQueHago']]],
  ['phone-numbers', [[]]],
  ['shop', [['[data-actividad="keep"]', '#levels button'],
    ['[data-actividad="shop"]', '#levels button']]],
  ['shopping', [['#cardSections']]],
  ['turns-mirrors', [[]]], ['whats-missing', [[]]],
  ['clock', [['#modes .btn-mode', '#levels .btn-level']]],
  ['spelling', [[]]], ['dictionary', [[]]],
  ['bullying-chat', [['#listChats .chat-card:not(:first-child)']]],
  ['phishing-alert', [['#listChats .chat-card:not(:first-child)']]],
  ['good-manners', [['#app .btn-level']]],
  ['education-norms', [['#app .btn-level']]],
];


/* Activates the first visible, enabled match. viaKeyboard focuses it and presses
   Enter, the way a keyboard user activates a control; otherwise it clicks it. */
async function clickFirstEnabled(page, selector, viaKeyboard = false) {
  const locators = page.locator(selector);
  const count = await locators.count();
  for (let i = 0; i < count; i += 1) {
    const locator = locators.nth(i);
    if (!await locator.isVisible().catch(() => false)) continue;
    if (!await locator.isEnabled().catch(() => false)) continue;
    if (viaKeyboard) {
      await locator.focus({ timeout: 3000 });
      await page.keyboard.press('Enter');
    } else {
      await locator.click({ timeout: 3000 });
    }
    return true;
  }
  return false;
}


/* Tap-to-place and pairs: once a piece is picked («is-selected»), its partner is the
   next enabled control in the same section that lies outside the picked piece's own
   group (the other column of a pair, the gap of a tray). The cursor rotates through
   the candidates, so every partner is tried in turn. Marks the partner and returns
   how many candidates there were (0 when none). */
async function markPartner(page, cursor) {
  return page.evaluate((n) => {
    document.querySelectorAll('[data-smoke-partner]').forEach(el => el.removeAttribute('data-smoke-partner'));
    const visible = el => {
      const style = getComputedStyle(el);
      return el.getClientRects().length > 0 && style.visibility !== 'hidden' && style.display !== 'none';
    };
    const picked = [...document.querySelectorAll('.is-selected')].find(visible);
    if (!picked) return 0;
    const scope = picked.closest('section, main, #app') || document.body;
    const pool = [...scope.querySelectorAll('button, [role="button"][tabindex="0"]')].filter(el =>
      el !== picked && visible(el) && !el.disabled && !el.classList.contains('is-selected') &&
      !(picked.parentElement && picked.parentElement.contains(el)));
    if (!pool.length) return 0;
    pool[n % pool.length].setAttribute('data-smoke-partner', '1');
    return pool.length;
  }, cursor);
}


/* Keypad activities: the digits are typed with the keyboard (even turns) or with the
   on-screen keys (odd turns), then checked with Enter or with the check key. */
async function typeKeypad(page, digits, viaKeyboard) {
  if (viaKeyboard) {
    await page.keyboard.type(digits);
    await page.keyboard.press('Enter');
    return;
  }
  for (const digit of digits) {
    const key = page.locator('.answer-pad .answer-key').filter({ hasText: new RegExp('^' + digit + '$') });
    await key.first().click({ timeout: 3000 });
    await page.waitForTimeout(40);
  }
  await clickFirstEnabled(page, '.answer-pad .answer-key-check');
}


/* Stars shown by the activity (0 when the activity has no #stars counter). */
async function starsCount(page) {
  if (!await page.locator('#stars').count()) return 0;
  const match = (await page.locator('#stars').innerText()).match(/\d+/);
  return match ? Number(match[0]) : 0;
}


/* Plays one round to its closing screen. Every wrong answer must be acknowledged
   («Entendido») before the next try, as a learner would do. A purchase (La Tienda)
   is paid by moving every coin to the counter first. The journey fails if the
   round stops moving. */
async function exerciseRoutimeRound(page, menuPicks, slug) {
  await page.reload({ waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
  await waitForApp(page);
  for (const selector of menuPicks || []) {
    await page.locator(selector).first().waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
    assert.ok(await clickFirstEnabled(page, selector), 'Cannot open ' + selector);
    await page.waitForTimeout(SETTLE_MS);
  }
  /* Closing screens: the common end screen, the closing rule of a chat, or the
     celebration title of the pages that finish inside #app.
     The shared celebration (suite:celebrate) also counts: when it is shown,
     `<main>` carries .is-celebrating and the app's own end screen is hidden
     (`main.is-celebrating > :not(.celebration) { display: none }`), so the
     round ends in the celebration layer and nowhere else. */
  const END = [
    '#endScreen:not(.hidden)', '#reglaFinal:not(.hidden)', '.titulo-celebracion', '.celebration-title',
    '#app-celebration:not(.hidden)', '.celebration:not(.hidden)',
  ].join(', ');
  /* EndVisible checks whether ANY of the final screens is visible, not just the
     first: the list includes the shared celebration, and that layer can
     be empty (0x0), which Playwright treats as not visible, while the
     app's own final screen, which is visible, would go unseen. */
  const endVisible = async () => {
    const screens = page.locator(END);
    const total = await screens.count();
    for (let i = 0; i < total; i += 1) {
      if (await screens.nth(i).isVisible().catch(() => false)) return true;
    }
    return false;
  };
  /* Every third activation goes through the keyboard, so the round is played both
     with the mouse and with the keyboard. */
  let activations = 0;
  const keyboardTurn = () => {
    activations += 1;
    return activations % 3 === 0;
  };
  /* The last situation's timer swaps the round for its closing screen while a click
     is still waiting for an option, so that click can time out. If the round has
     ended, that is not a failure: the next pass of the loop sees the closing screen. */
  const safeClick = (selector) => clickFirstEnabled(page, selector, keyboardTurn()).catch(async (error) => {
    if (await endVisible()) return false;
    throw error;
  });
  const keypadAnswer = ROUTIME_KEYPAD_ANSWERS[slug];
  let keypadTurns = 0;
  let cursor = 0;
  const ANSWERS = [
    '.sign-tile', '.pair-word', '.letter-option', '.option-pictogram',
    '#options .btn-option', '#options .box', '#options .option-figure', '#options .pad',
    '#boxes .box', '#listsDay .box',
    '#boxesSections .box', '#boxesReconocer .btn-option', '#optionsQueHago .btn-option', '#optionsKnowledge .btn-option',
    '#optionsReconocer .btn-option', '#quizOptions .btn-option', '#scene .object',
    '#optionsQuiz .btn-option', '#actionsShop .btn-option', '#chatOptions .btn-option',
    '#app .btn-option', '#app .btn-option', '#chatOptions button',
  ].join(', ');
  const NEXTS = [
    '#btnNext', '#btnNextQuiz', '#nextButton', '#nextBtn', '#nextCardBtn', '#btnContinueShop',
    '#btnNextSections', '#btnNextList', '#btnNextKnowledge', '#btnNextReconocer', '#btnNextQueHago',
    '#quizNextBtn', '#startQuizBtn', '#btnListo',
  ].join(', ');
  const PAY = '#actionsShop .btn:not(.btn-option)';
  let answered = 0;
  let stalled = 0;
  const starsBefore = await starsCount(page);
  for (let step = 0; step < 400; step += 1) {
    if (await endVisible()) {
      assert.ok(answered >= 1, 'The round ended without answering any question');
      /* A star is earned only for a right answer on the first try. The driver always
         takes the first enabled option, so a round can end with none; the check is
         that the stars never go down. */
      assert.ok(await starsCount(page) >= starsBefore, 'Stars must not go down during a round');
      return 1;
    }
    let label = '';
    if (await safeClick('.btn-got-it')) label = 'ack';
    else if (await safeClick('#btnPlay, #btnContinueIntro')) label = 'start';
    else if (await safeClick(NEXTS)) label = 'next';
    else if (await page.locator(PAY).first().isVisible().catch(() => false)) {
      for (let coin = 0; coin < 20 && await safeClick('#mesaShop button'); coin += 1) {
        await page.waitForTimeout(SETTLE_MS);
      }
      await safeClick(PAY);
      label = 'pay';
    } else if (keypadAnswer && await page.locator('.answer-pad .answer-key').first().isVisible().catch(() => false)) {
      keypadTurns += 1;
      await typeKeypad(page, await keypadAnswer(page), keypadTurns % 2 === 0);
      answered += 1;
      label = 'keypad';
    } else if (await page.locator('.is-selected').first().isVisible().catch(() => false)) {
      cursor += 1;
      const candidates = await markPartner(page, cursor);
      if (candidates && await clickFirstEnabled(page, '[data-smoke-partner="1"]', keyboardTurn())) {
        label = 'partner';
      }
    } else if (await safeClick(ANSWERS)) { answered += 1; label = 'answer'; }
    if (label) {
      if (process.env.UI_SMOKE_TRACE) process.stdout.write(' ' + label);
      stalled = 0;
      await page.waitForTimeout(SETTLE_MS);
      continue;
    }
    stalled += 1;
    if (stalled === 39 && process.env.UI_SMOKE_TRACE) {
      const dump = await page.evaluate(() => ({
        selected: [...document.querySelectorAll('.is-selected')].map(e => e.outerHTML.slice(0, 120)),
        roles: [...document.querySelectorAll('[role="button"]')].map(e => e.outerHTML.slice(0, 120)),
      }));
      process.stdout.write('\nDIAGNOSTICO ' + JSON.stringify(dump) + '\n');
    }
    assert.ok(stalled < 40, 'The round is stuck: there is no answer, no «Entendido» and no «Siguiente»');
    await page.waitForTimeout(150);
  }
  assert.fail('The round does not reach its final screen in 400 steps');
}


/* Ecos: a sequence of pads. The game plays the sequence back on its own (pads
   disabled, one lit at a time) and then waits for the same sequence. An observer
   installed before the page scripts counts each finished playback and keeps its
   lit order; the driver repeats that order, round after round, until the closing
   screen shows. */
const ECOS_RECORDER = `(() => {
  window.__ecosPlaybacks = 0;
  window.__ecosLastSeq = [];
  window.__ecosScans = 0;
  let current = [];
  let playing = false;
  let lastLit = -1;
  const scan = () => {
    window.__ecosScans += 1;
    const pads = [...document.querySelectorAll('.pad')];
    if (!pads.length) return;
    const now = pads.some(p => p.disabled);
    if (now && !playing) current = [];
    if (!now && playing) { window.__ecosLastSeq = current.slice(); window.__ecosPlaybacks += 1; }
    playing = now;
    const lit = pads.findIndex(p => p.classList.contains('active'));
    if (now && lit >= 0 && lit !== lastLit) current.push(lit);
    lastLit = now ? lit : -1;
  };
  new MutationObserver(scan).observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'disabled'],
  });
})();`;


async function exerciseEcos(page) {
  await page.addInitScript(ECOS_RECORDER);
  await page.reload({ waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
  await waitForApp(page);
  await clickFirstEnabled(page, '#btnPlay');
  const END = '#endScreen:not(.hidden)';
  let seen = 0;
  let rounds = 0;
  for (let guard = 0; guard < 80; guard += 1) {
    if (await page.locator(END).count()) break;
    let waited = 0;
    while (waited < 20000) {
      const ready = await page.evaluate(n => window.__ecosPlaybacks > n ||
        !!document.querySelector('#endScreen:not(.hidden)'), seen);
      if (ready) break;
      await page.waitForTimeout(100);
      waited += 100;
    }
    assert.ok(waited < 20000, 'Ecos does not play the sequence again');
    const played = await page.evaluate(() => ({ count: window.__ecosPlaybacks, seq: window.__ecosLastSeq }));
    if (await page.locator(END).count()) break;
    seen = played.count;
    assert.ok(played.seq.length, 'Ecos does not play any sequence');
    for (const index of played.seq) {
      await page.locator('.pad').nth(index).click({ timeout: 3000 });
      await page.waitForTimeout(160);
    }
    /* The game then waits for «Siguiente» before the next playback. */
    await page.waitForTimeout(300);
    await clickFirstEnabled(page, '#btnNext');
    rounds += 1;
  }
  assert.ok(await page.locator(END).count(),
    'Ecos does not reach its final screen');
  return rounds ? 1 : 0;
}

    /* Routime tool screens that the generic activity walk cannot drive: each one is checked for
       the controls it must show. Returns null when the route is not one of them. */
    async function routimeTools(page, route) {
      const { assert, clickFirstVisible, NAV_TIMEOUT } = h;
        if (route.includes('/tools/categories/')) {
        await page.locator('#categoriaPrompt').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
        assert.ok(await page.locator('#options .caja:visible').count(),
          'Categories does not show its options');
        return 1;
        }
        if (route.includes('/tools/clock/')) {
        assert.ok(await clickFirstVisible(page, '#modos .btn-modo:visible'),
          'Clock does not show the practice modes');
        assert.ok(await clickFirstVisible(page, '#niveles .btn-level:visible'),
          'Clock does not show the levels');
        await page.locator('#questionText:visible').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
        assert.ok(await page.locator('#options .btn-option:visible').count(),
          'Clock does not show the answers to the question');
        return 1;
        }
        if (route.includes('/tools/ecos/')) {
        await page.locator('#options .pad:visible').first().waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
        return 1;
        }
        if (route.includes('/tools/whats-missing/')) {
        await page.locator('#objetos .objeto:visible').first().waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
        await page.locator('#btnListo:visible').waitFor({ state: 'visible', timeout: NAV_TIMEOUT });
        return 1;
        }
      return null;
    }
  return {
    hashRoutes: [],
    fontSizePrefs: {"tamanoLetra":"muygrande"},
    ownSoundSettings: true,
    aboutPage: exerciseRoutimeAboutPage,
    aboutLabel: 'achievements',
    journeyFor: async function (page, route) {
      if (route.includes('/tools/ecos/')) return exerciseEcos(page);
      const plan = ROUTIME_ROUNDS.find(([slug]) => route.includes('/tools/' + slug + '/'));
      if (plan) {
        let rounds = 0;
        for (const picks of plan[1]) rounds += await exerciseRoutimeRound(page, picks, plan[0]);
        return rounds;
      }
      if (route.includes('/tools/safe-chat/')) return exerciseRoutimeSafeChat(page);
      const tools = await routimeTools(page, route);
      if (tools !== null) return tools;
      return exerciseActivityApp(page);
    },
    nativeSettings: async function (page, baseUrl) {
      await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
      const progress = JSON.stringify({ stars: 4, completed: 1 });
      await page.evaluate(saved => {
        localStorage.setItem('routime:pairs', saved);
        localStorage.setItem('routime:locale', 'en');
        localStorage.setItem('routime:my-details', JSON.stringify({ ownAddress: 'Calle de prueba 12' }));
      }, progress);
      await resetFromDrawer(page, 'person');
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('routime:pairs')), progress,
        'Resetting personal data must keep the progress');
      assert.ok(!(await page.evaluate(() => localStorage.getItem('routime:my-details') || '')).includes('Calle de prueba 12'),
        'Resetting personal data must erase the saved address');
      await resetFromDrawer(page, 'reset');
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('routime:pairs')), null,
        'Resetting the whole app must clear its progress');
    },
  };
};
