/* ============================================================
   Routime — The Shop (autonomy: using money in real
   life). Data in data.js. Shared visual money in
   assets/js/money.js (App.money). Three activities:
   - A purchase: a complete guided simulation in 3 steps —
     is there enough? → pay (your purse is FINITE: each token is used
     once) → is the change right? If there is not enough and you see it,
     you choose something cheaper; if the change is wrong and you see it,
     the shopkeeper corrects it. Never a punishment (rule 5).
   - What's left? and Much or little?: a money quiz on the generic runner
     (same pattern as The Purse): generated cases, a Socratic hint at the
     first mistake (rule 12) and an explanation generated from the case itself
     (rule 11).
   Expenses and references ALWAYS use the real price from the PRODUCTOS
   bank. Amounts in cents (whole numbers).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'la-tienda';
  var $ = App.utils.$;

  var starsEl = $('#stars');

  var format = App.dinero.formatear;
  var spoken = App.dinero.hablado;
  var ariaMoney = App.dinero.aria;
  var createCard = App.dinero.crearFicha;
  var decompose = App.dinero.descomponer;

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  ['completadosTienda', 'completadosQuedame', 'completadosMucho', 'completadosPaga', 'completadosFiar']
    .forEach(function (key) { if (!progress[key]) progress[key] = {}; });

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;
  function data() { return DATA[App.i18n.locale()] || DATA.es; }
  function chance(list) { return list[Math.floor(Math.random() * list.length)]; }
  function lowercase(name) { return name.charAt(0).toLowerCase() + name.slice(1); }

  /* ---- Pantallas ---- */
  var SCREENS = ['menuScreen', 'screenLevels', 'screenGameQuiz',
    'screenGameShop', 'endScreen'];
  function show(id) {
    SCREENS.forEach(function (p) { $('#' + p).classList.add('hidden'); });
    $('#' + id).classList.remove('hidden');
  }

  /* Amount distractors: close, different and positive. */
  function distractorsOf(correct, stepValue) {
    var list = [];
    App.utils.shuffle([stepValue, 100, stepValue * 2]).forEach(function (d) {
      [correct + d, correct - d].forEach(function (x) {
        if (x > 0 && x !== correct && list.indexOf(x) === -1 && list.length < 2) list.push(x);
      });
    });
    while (list.length < 2) list.push(correct + (list.length + 1) * stepValue);
    return list;
  }

  /* ============================================================
     Generic money quiz runner (The Purse pattern)
     ============================================================ */
  var statementQuizEl = $('#enunciadoQuiz');
  var optionsQuizEl = $('#optionsQuiz');
  var feedbackQuizEl = $('#feedbackQuiz');
  var explanationQuizWrap = $('#explanationQuizWrap');
  var explanationQuizEl = $('#explanationQuiz');
  var btnNextQuiz = $('#btnNextQuiz');

  var activityCurrent = 'shop';
  var levelQ = null;
  var instanceQ = null;
  var idxQ = 0;
  var hitsQ = 0;
  var attemptsQ = 0;
  var resueltoQ = false;
  var optionButtons = [];

  function cfgCurrent() { return ACTIVIDADES[activityCurrent]; }

  function showTextQuiz(text) {
    explanationQuizEl.textContent = text;
    explanationQuizWrap.classList.remove('hidden');
  }

  function paintTableQuiz(pieces) {
    var tableEl = $('#mesaMoney');
    App.dinero.pintarFichas(tableEl, pieces);
    tableEl.classList.toggle('hidden', !pieces || !pieces.length);
  }

  function paintProgressQuiz() {
    var total = data().perRound;
    $('#progressQuizFill').style.width = (idxQ / total * 100) + '%';
    $('#progressQuizText').textContent = '';
  }

  function startRoundQuiz(level) {
    levelQ = level;
    idxQ = 0;
    hitsQ = 0;
    if (cfgCurrent().onStart) cfgCurrent().onStart();
    show('screenGameQuiz');
    renderQuiz();
  }

  function renderQuiz() {
    var cfg = cfgCurrent();
    instanceQ = cfg.generate(levelQ);
    attemptsQ = 0;
    resueltoQ = false;
    feedbackQuizEl.textContent = '';
    feedbackQuizEl.className = 'feedback';
    explanationQuizWrap.classList.add('hidden');
    explanationQuizEl.textContent = '';
    btnNextQuiz.classList.add('hidden');

    statementQuizEl.textContent = cfg.statement(instanceQ);
    paintTableQuiz(cfg.table ? cfg.table(instanceQ) : null);

    optionsQuizEl.innerHTML = '';
    optionButtons = [];
    if (cfg.keypad) {
      buildKeypad();
    } else {
      cfg.options(instanceQ).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.text;
        btn.addEventListener('click', function () { answerQuiz(btn, op); });
        optionsQuizEl.appendChild(btn);
        optionButtons.push({ btn: btn, op: op });
      });
    }

    paintProgressQuiz();
    renderStars();
  }

  function solveQuiz(ok) {
    var cfg = cfgCurrent();
    resueltoQ = true;
    optionButtons.forEach(function (par) {
      par.btn.disabled = true;
      if (par.op.correcta) par.btn.classList.add('correct');
    });
    if (keypadDisplay) keypadKeys.forEach(function (key) { key.disabled = true; });
    showTextQuiz(cfg.explanation(instanceQ, ok));
    btnNextQuiz.classList.remove('hidden');
    btnNextQuiz.focus();
  }

  function answerQuiz(btn, op) {
    if (resueltoQ) return;
    if (op.correcta) {
      if (attemptsQ === 0) {
        hitsQ += 1;
        progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
        save();
        renderStars();
      }
      App.feedback.success(feedbackQuizEl);
      solveQuiz(true);
      return;
    }
    attemptsQ += 1;
    btn.classList.add('encourage');
    btn.disabled = true;
    App.feedback.encourage(feedbackQuizEl);
    if (attemptsQ === 1) {
      showTextQuiz(cfgCurrent().hint(instanceQ));
      App.feedback.lockUntilAck(optionButtons.map(function (p) { return p.btn; }), explanationQuizWrap);
    } else {
      solveQuiz(false);
    }
  }

  /* ---------- Keypad (cfg.keypad): the child types the amount left. ----------
     The digits fill the cents from the right, like a till: "3", "5", "0" is 3,50 €. */
  var MAX_AMOUNT_DIGITS = 6;
  var keypadTyped = '';
  var keypadDisplay = null;
  var keypadKeys = [];
  var keypadCheck = null;

  function buildKeypad() {
    keypadTyped = '';
    keypadKeys = [];
    keypadDisplay = document.createElement('p');
    keypadDisplay.className = 'answer-display';
    keypadDisplay.setAttribute('aria-live', 'polite');
    optionsQuizEl.appendChild(keypadDisplay);

    var pad = document.createElement('div');
    pad.className = 'answer-pad';
    function addKey(label, aria, action, extra) {
      var key = document.createElement('button');
      key.type = 'button';
      key.className = 'btn-option answer-key' + (extra ? ' ' + extra : '');
      key.textContent = label;
      if (aria) key.setAttribute('aria-label', aria);
      key.addEventListener('click', action);
      pad.appendChild(key);
      keypadKeys.push(key);
      return key;
    }
    ['1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach(function (d) {
      addKey(d, null, function () { pressDigit(d); });
    });
    addKey('⌫', App.i18n.t('eraseDigit'), eraseDigit, 'answer-key-erase');
    addKey('0', null, function () { pressDigit('0'); });
    keypadCheck = addKey('✓', App.i18n.t('checkAmount'), checkKeypad, 'answer-key-check');
    optionsQuizEl.appendChild(pad);
    paintKeypad();
  }

  function paintKeypad() {
    if (!keypadDisplay) return;
    keypadDisplay.textContent = keypadTyped === '' ? '' : format(parseInt(keypadTyped, 10));
  }

  function pressDigit(digit) {
    if (resueltoQ || keypadTyped.length >= MAX_AMOUNT_DIGITS) return;
    keypadTyped = (keypadTyped + digit).replace(/^0+(?=\d)/, '');
    paintKeypad();
  }

  function eraseDigit() {
    if (resueltoQ) return;
    keypadTyped = keypadTyped.slice(0, -1);
    paintKeypad();
  }

  document.addEventListener('keydown', function (event) {
    if (!cfgCurrent().keypad || resueltoQ || !keypadDisplay) return;
    if (/^[0-9]$/.test(event.key)) { pressDigit(event.key); event.preventDefault(); }
    else if (event.key === 'Backspace') { eraseDigit(); event.preventDefault(); }
    else if (event.key === 'Enter') { checkKeypad(); event.preventDefault(); }
  });

  function checkKeypad() {
    if (resueltoQ) return;
    if (keypadTyped === '') {
      feedbackQuizEl.className = 'feedback';
      feedbackQuizEl.textContent = App.i18n.t('typeAmount');
      return;
    }
    var typed = parseInt(keypadTyped, 10);
    if (typed === cfgCurrent().correctCents(instanceQ)) {
      if (attemptsQ === 0) {
        hitsQ += 1;
        progress.stars += 1;
        if (App.feedback && App.feedback.star) App.feedback.star();
        save();
        renderStars();
      }
      App.feedback.success(feedbackQuizEl);
      keypadDisplay.classList.add('correct');
      keypadCheck.classList.add('correct');
      solveQuiz(true);
      return;
    }
    attemptsQ += 1;
    keypadTyped = '';
    paintKeypad();
    App.feedback.encourage(feedbackQuizEl);
    if (attemptsQ === 1) {
      showTextQuiz(cfgCurrent().hint(instanceQ));
      App.feedback.lockUntilAck(keypadKeys, explanationQuizWrap);
    } else {
      solveQuiz(false);
    }
  }

  function nextQuiz() {
    idxQ += 1;
    if (idxQ >= data().perRound) endRound(hitsQ, levelQ);
    else renderQuiz();
  }

  /* ============================================================
     Quiz activities configuration
     ============================================================ */
  var balanceQ = 0;      /* "What's left?": running balance of the sequence */
  var expenseIdxQ = 0;
  var week = null;   /* Weekly allowance: {saldo, objective, dia} */

  var ACTIVIDADES = {

    /* --- "What's left?" — chained subtraction of real expenses --- */
    keep: {
      esQuiz: true,
      /* The amount left is typed on a keypad: the answer is built, not picked. */
      keypad: true,
      correctCents: function (instance) { return instance.left; },
      instruction: 'instructionKeep',
      progressKey: 'completadosQuedame',
      summary: 'summaryKeep',
      levels: function () { return data().amount.levels; },
      onStart: function () { balanceQ = 0; expenseIdxQ = 0; },
      generate: function (level) {
        /* Every 3 expenses a new sequence starts with a bill. */
        var candidates = [];
        var filtrar = function () {
          return data().products.filter(function (p) {
            return p.bucket === level.id && p.priceCent < balanceQ;
          });
        };
        if (expenseIdxQ % 3 === 0) balanceQ = chance([1000, 2000]);
        candidates = filtrar();
        if (!candidates.length) {
          /* Less left than the cheapest product: new bill. */
          balanceQ = chance([1000, 2000]);
          candidates = filtrar();
        }
        expenseIdxQ += 1;
        var product = chance(candidates);
        var left = balanceQ - product.priceCent;
        var instance = {
          balance: balanceQ,
          pictogram: product.pictogram,
          name: product.name,
          expense: product.priceCent,
          left: left,
          amounts: App.utils.shuffle([left].concat(distractorsOf(left, level.step)))
        };
        balanceQ = left;   /* the next expense starts from what is left */
        return instance;
      },
      statement: function (instance) {
        return instance.pictogram + ' ' + App.i18n.t('enunciadoKeep')
          .replace('{saldo}', format(instance.balance))
          .replace('{name}', lowercase(instance.name))
          .replace('{gasto}', format(instance.expense));
      },
      table: function (instance) { return decompose(instance.balance); },
      options: function (instance) {
        return instance.amounts.map(function (cent) {
          return { text: format(cent), correcta: cent === instance.left };
        });
      },
      hint: function () { return App.i18n.t('hintKeep'); },
      explanation: function (instance, ok) {
        return App.i18n.t(ok ? 'explanationKeepOk' : 'explanationKeepAlmost')
          .replace('{saldo}', format(instance.balance))
          .replace('{name}', instance.name)
          .replace('{gasto}', format(instance.expense))
          .replace('{queda}', format(instance.left));
      }
    },

    /* --- Much or little? — sense of price --- */
    mucho: {
      esQuiz: true,
      instruction: 'instructionMucho',
      progressKey: 'completadosMucho',
      summary: 'summaryMucho',
      levels: function () { return data().mucho.levels; },
      generate: function (level) {
        var product = chance(data().products);
        var isOk = Math.random() < 0.5;
        var shown = isOk ? product.priceCent : product.priceCent * level.mult;
        return {
          pictogram: product.pictogram,
          name: product.name,
          ref: product.priceCent,
          mostrado: shown,
          isOk: isOk
        };
      },
      statement: function (instance) {
        return instance.pictogram + ' ' + App.i18n.t('enunciadoMucho')
          .replace('{name}', instance.name)
          .replace('{mostrado}', format(instance.mostrado));
      },
      table: function () { return null; },
      /* Two options in fixed order (rule 11: max 3). */
      options: function (instance) {
        return [
          { text: App.i18n.t('thisOk'), correcta: instance.isOk },
          { text: App.i18n.t('esDemasiado'), correcta: !instance.isOk }
        ];
      },
      hint: function (instance) {
        return App.i18n.t('hintMucho').replace('{name}', lowercase(instance.name));
      },
      explanation: function (instance) {
        return App.i18n.t(instance.isOk ? 'explanationMuchoOk' : 'explanationMuchoWrong')
          .replace('{name}', lowercase(instance.name))
          .replace('{ref}', format(instance.ref))
          .replace('{mostrado}', format(instance.mostrado));
      }
    },

    /* --- Weekly allowance — budgeting with a goal --- */
    pay: {
      esQuiz: true,
      instruction: 'instruccionPaga',
      progressKey: 'completadosPaga',
      summary: 'resumenPaga',
      levels: function () { return data().amount.levels; },
      onStart: function () { week = null; },
      generate: function (level) {
        if (!week || week.day >= 6) {
          /* New week: 20 € allowance and Saturday's goal from the
             level's bucket (so the calculations respect rule 13). */
          var objectives = data().products.filter(function (p) {
            return p.bucket === level.id && p.priceCent >= 300 && p.priceCent <= 1000;
          });
          week = { balance: 2000, objective: chance(objectives), day: 0 };
        }
        week.day += 1;
        var instance;
        if (week.day === 6) {
          /* Saturday: the reward. It always fits by construction
             (only bought if there's still enough for the goal). */
          instance = {
            day: week.day,
            balance: week.balance,
            pictogram: week.objective.pictogram,
            name: week.objective.name,
            price: week.objective.priceCent,
            objective: week.objective,
            isSaturday: true,
            canDo: true,
            wouldBeLeft: week.balance - week.objective.priceCent
          };
        } else {
          var temptations = data().products.filter(function (p) {
            return p.bucket === level.id && p.priceCent < week.balance && p !== week.objective;
          });
          var product = chance(temptations);
          var canDo = (week.balance - product.priceCent) >= week.objective.priceCent;
          instance = {
            day: week.day,
            balance: week.balance,
            pictogram: product.pictogram,
            name: product.name,
            price: product.priceCent,
            objective: week.objective,
            isSaturday: false,
            canDo: canDo,
            wouldBeLeft: week.balance - product.priceCent
          };
          /* The balance ALWAYS evolves based on the correct action:
             failing never ruins the week (rule 5). */
          if (canDo) week.balance -= product.priceCent;
        }
        return instance;
      },
      statement: function (instance) {
        var key = instance.isSaturday ? 'enunciadoPaySabado' : 'enunciadoPayDay';
        return instance.pictogram + ' ' + App.i18n.t(key)
          .replace('{dia}', App.i18n.t('dia' + instance.day))
          .replace('{saldo}', format(instance.balance))
          .replace('{name}', lowercase(instance.name))
          .replace('{precio}', format(instance.price));
      },
      table: function (instance) { return decompose(instance.balance); },
      options: function (instance) {
        return [
          { text: App.i18n.t('if'), correcta: instance.canDo },
          { text: App.i18n.t('no'), correcta: !instance.canDo }
        ];
      },
      hint: function (instance) {
        return App.i18n.t('hintPay').replace('{objetivo}', lowercase(instance.objective.name));
      },
      explanation: function (instance) {
        if (instance.isSaturday) {
          return App.i18n.t('explanationPaySabado')
            .replace('{saldo}', format(instance.balance))
            .replace('{name}', lowercase(instance.name))
            .replace('{precio}', format(instance.price))
            .replace('{queda}', format(instance.wouldBeLeft));
        }
        return App.i18n.t(instance.canDo ? 'explanationPayIf' : 'explanationPayNo')
          .replace('{saldo}', format(instance.balance))
          .replace('{name}', lowercase(instance.name))
          .replace('{precio}', format(instance.price))
          .replace('{queda}', format(instance.wouldBeLeft))
          .replace('{objetivo}', lowercase(instance.objective.name))
          .replace('{precioObjetivo}', format(instance.objective.priceCent));
      }
    },

    /* --- Is it trustworthy? — suspicious bargains (a lead-in to scams) --- */
    credit: {
      esQuiz: true,
      instruction: 'instructionCredit',
      progressKey: 'completadosFiar',
      summary: 'summaryCredit',
      levels: function () { return data().credit.levels; },
      generate: function (level) {
        /* Only products with a high reference price: the bargain is perceived
           as such (≥ 4.50 €). */
        var candidates = data().products.filter(function (p) { return p.priceCent >= 450; });
        var product = chance(candidates);
        var isTrustworthy = Math.random() < 0.5;
        var shown = product.priceCent;
        if (!isTrustworthy) {
          shown = Math.max(5, Math.round(product.priceCent / level.div / 5) * 5);
        }
        return {
          pictogram: product.pictogram,
          name: product.name,
          ref: product.priceCent,
          mostrado: shown,
          isTrustworthy: isTrustworthy,
          context: 1 + Math.floor(Math.random() * 3)
        };
      },
      statement: function (instance) {
        return instance.pictogram + ' ' + App.i18n.t('enunciadoCredit')
          .replace('{contexto}', App.i18n.t('contextoFiar' + instance.context))
          .replace('{name}', lowercase(instance.name))
          .replace('{precio}', format(instance.mostrado));
      },
      table: function () { return null; },
      options: function (instance) {
        return [
          { text: App.i18n.t('pareceCredit'), correcta: instance.isTrustworthy },
          { text: App.i18n.t('sospechoso'), correcta: !instance.isTrustworthy }
        ];
      },
      hint: function (instance) {
        return App.i18n.t('hintCredit').replace('{name}', lowercase(instance.name));
      },
      explanation: function (instance) {
        return App.i18n.t(instance.isTrustworthy ? 'explanationCreditOk' : 'explanationCreditWrong')
          .replace('{name}', instance.name)
          .replace('{ref}', format(instance.ref))
          .replace('{mostrado}', format(instance.mostrado));
      }
    },

    /* --- A purchase — its own 3-step engine --- */
    shop: {
      esQuiz: false,
      instruction: 'instructionShop',
      progressKey: 'completadosTienda',
      summary: 'summaryShop',
      levels: function () { return data().amount.levels; }
    }
  };

  /* ============================================================
     Menu, levels and end (shared)
     ============================================================ */
  function abrirActivity(id) {
    activityCurrent = id;
    var cfg = cfgCurrent();
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show(document.querySelector('.card-tile-activity[data-actividad="' + id + '"]'));
    $('#instructionActivity').textContent = '';
    renderLevels();
    show('screenLevels');
  }

  function renderLevels() {
    var cfg = cfgCurrent();
    var cont = $('#levels');
    cont.innerHTML = '';
    cfg.levels().forEach(function (n) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-level';
      var times = progress[cfg.progressKey][n.id] || 0;
      btn.innerHTML = n.name + ' — ' + n.description ;

      btn.addEventListener('click', function () {
        if (cfg.esQuiz) startRoundQuiz(n);
        else startRoundShop(n);
      });
      cont.appendChild(btn);
    });
  }

  function endRound(hits, level) {
    var cfg = cfgCurrent();
    progress[cfg.progressKey][level.id] = (progress[cfg.progressKey][level.id] || 0) + 1;
    save();
    var total = cfg.esQuiz ? data().perRound : data().perRoundShop;
    $('#endSummary').textContent = App.i18n.t('roundSummary').replace('{hits}', hits).replace('{total}', total);
    show('endScreen');
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ============================================================
     A purchase — 3-step engine
     ============================================================ */
  var statementShopEl = $('#enunciadoShop');
  var tableShopEl = $('#mesaShop');
  var counterEl = $('#counter');
  var zonePayEl = $('#zonePayment');
  var actionsShopEl = $('#actionsShop');
  var feedbackShopEl = $('#feedbackShop');
  var explanationShopWrap = $('#explanationShopWrap');
  var explanationShopEl = $('#explanationShop');
  var btnContinueShop = $('#btnContinueShop');

  var levelT = null;
  var purchaseIdx = 0;
  var hitsT = 0;
  var purchase = null;         /* state of the purchase in progress */
  var attemptsStep = 0;
  var alContinue = null;    /* what to do when Continue is tapped */

  function generateShopping(level) {
    var bucket = data().products.filter(function (p) { return p.bucket === level.id; });
    var reaches = Math.random() < 0.5;
    var product, alternative, total;
    if (reaches) {
      product = chance(bucket);
      alternative = null;
      total = product.priceCent + chance([0, 100, 200, 500]);
    } else {
      /* The wallet isn't enough for 'producto', but is enough for a
         cheaper one (frustration-free resolution). */
      var sorted = bucket.slice().sort(function (a, b) { return a.priceCent - b.priceCent; });
      product = chance(sorted.slice(1));
      var cheap = sorted.filter(function (x) { return x.priceCent < product.priceCent; });
      alternative = chance(cheap);
      var gap = product.priceCent - alternative.priceCent;
      /* Better with some leftover: this way the change step is
         also practiced in the "not enough" branch. */
      var extras = [level.step, 100, 200].filter(function (e) { return e < gap; });
      total = alternative.priceCent + (extras.length ? chance(extras) : 0);
    }
    return {
      producto: product,
      alternative: alternative,
      reaches: reaches,
      purse: App.utils.shuffle(decompose(total)),
      onCounter: [],
      paid: 0,
      changeGood: 0,
      changeShown: [],
      changeIsOk: true,
      miss: false
    };
  }

  function totalPurse() {
    return purchase.purse.reduce(function (s, c) { return s + c; }, 0);
  }
  function totalCounter() {
    return purchase.onCounter.reduce(function (s, c) { return s + c; }, 0);
  }

  function paintProgressShop() {
    var total = data().perRoundShop;
    $('#progressShopFill').style.width = (purchaseIdx / total * 100) + '%';
    $('#progressShopText').textContent = '';
  }

  /* The sign shows the product being bought: its picture, and its name and price. */
  function paintSign() {
    $('#productoShop').textContent = purchase.producto.pictogram;
    $('#priceShop').textContent = purchase.producto.name + ' · ' + format(purchase.producto.priceCent);
    $('#cartelProducto').classList.remove('hidden');
  }

  function clearStepShop() {
    feedbackShopEl.textContent = '';
    feedbackShopEl.className = 'feedback';
    explanationShopWrap.classList.add('hidden');
    explanationShopEl.textContent = '';
    btnContinueShop.classList.add('hidden');
    actionsShopEl.innerHTML = '';
    attemptsStep = 0;
  }

  function showTextShop(text) {
    explanationShopEl.textContent = text;
    explanationShopWrap.classList.remove('hidden');
  }

  function offerContinue(fn) {
    alContinue = fn;
    actionsShopEl.innerHTML = '';
    btnContinueShop.classList.remove('hidden');
    btnContinueShop.focus();
  }

  function buttonsIfNo(onAnswer) {
    actionsShopEl.innerHTML = '';
    [{ key: 'if', value: true }, { key: 'no', value: false }].forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = App.i18n.t(op.key);
      btn.addEventListener('click', function () { onAnswer(btn, op.value); });
      actionsShopEl.appendChild(btn);
    });
  }

  function startRoundShop(level) {
    levelT = level;
    purchaseIdx = 0;
    hitsT = 0;
    show('screenGameShop');
    newerPurchase();
  }

  function newerPurchase() {
    purchase = generateShopping(levelT);
    paintProgressShop();
    renderStars();
    buildStep1();
  }

  /* ---- Step 1: is there enough? ---- */
  function buildStep1() {
    clearStepShop();
    paintSign();
    zonePayEl.classList.add('hidden');
    App.dinero.pintarFichas(tableShopEl, purchase.purse);
    tableShopEl.classList.remove('hidden');
    var text = App.i18n.t('paso1Enunciado')
      .replace('{name}', purchase.producto.name)
      .replace('{precio}', format(purchase.producto.priceCent));
    statementShopEl.textContent = text;
    buttonsIfNo(answerStep1);
  }

  function resolveStep1() {
    var key = purchase.reaches ? 'explicaLlega' : 'explicaNoLlega';
    var text = App.i18n.t(key)
      .replace('{total}', format(totalPurse()))
      .replace('{precio}', format(purchase.producto.priceCent));
    if (!purchase.reaches) {
      text += ' ' + App.i18n.t('resolucionNoLlega')
        .replace('{name}', lowercase(purchase.alternative.name))
        .replace('{precio}', format(purchase.alternative.priceCent));
    }
    showTextShop(text);
    offerContinue(function () {
      if (!purchase.reaches) {
        purchase.producto = purchase.alternative;   /* you choose the cheap one */
      }
      buildStep2();
    });
  }

  function answerStep1(btn, saidIf) {
    if (saidIf === purchase.reaches) {
      App.feedback.success(feedbackShopEl);
      resolveStep1();
      return;
    }
    attemptsStep += 1;
    purchase.miss = true;
    btn.classList.add('encourage');
    btn.disabled = true;
    App.feedback.encourage(feedbackShopEl);
    if (attemptsStep === 1) {
      showTextShop(App.i18n.t('hintPaso1'));
      App.feedback.lockUntilAck(App.utils.$$('.btn-option', actionsShopEl), explanationShopWrap);
    } else {
      resolveStep1();
    }
  }

  /* ---- Paso 2: pay (monedero finito) ---- */
  function buildStep2() {
    clearStepShop();
    paintSign();
    statementShopEl.textContent = App.i18n.t('paso2Enunciado')
      .replace('{precio}', format(purchase.producto.priceCent));
    zonePayEl.classList.remove('hidden');
    paintPay();
    var btnPay = document.createElement('button');
    btnPay.type = 'button';
    btnPay.className = 'btn';
    btnPay.textContent = App.i18n.t('btnPay');
    btnPay.addEventListener('click', pay);
    actionsShopEl.innerHTML = '';
    actionsShopEl.appendChild(btnPay);
  }

  /* The purse and the counter: tapping a token moves it to the other
     side. Each token exists ONCE, as in real life. */
  function paintPay() {
    tableShopEl.innerHTML = '';
    purchase.purse.forEach(function (cent, i) {
      var btn = createCard(cent, true);
      btn.setAttribute('aria-label', ariaMoney(cent));
      btn.addEventListener('click', function () {
        purchase.purse.splice(i, 1);
        purchase.onCounter.push(cent);
        paintPay();
      });
      tableShopEl.appendChild(btn);
    });
    counterEl.innerHTML = '';
    purchase.onCounter.forEach(function (cent, i) {
      var btn = createCard(cent, true);
      btn.setAttribute('aria-label', App.i18n.t('ariaRemoveDelCounter').replace('{d}', ariaMoney(cent)));
      btn.addEventListener('click', function () {
        purchase.onCounter.splice(i, 1);
        purchase.purse.push(cent);
        paintPay();
      });
      counterEl.appendChild(btn);
    });
    $('#totalCounter').textContent = '';
  }

  function pay() {
    var priceValue = purchase.producto.priceCent;
    var spot = totalCounter();
    if (spot < priceValue) {
      attemptsStep += 1;
      purchase.miss = true;
      App.feedback.encourage(feedbackShopEl);
      var text = attemptsStep === 1 ? App.i18n.t('faltaDinero1') :
        App.i18n.t('faltaDinero2').replace('{dif}', spoken(priceValue - spot));
      showTextShop(text);
      return;
    }
    purchase.paid = spot;
    purchase.changeGood = spot - priceValue;
    App.feedback.success(feedbackShopEl);
    if (purchase.changeGood === 0) {
      /* Exact payment: no change to check. */
      showTextShop(App.i18n.t('paymentJusto'));
      offerContinue(finishPurchase);
      return;
    }
    buildStep3();
  }

  /* ---- Step 3: is the change correct? ---- */
  function buildStep3() {
    clearStepShop();
    $('#cartelProducto').classList.add('hidden');
    zonePayEl.classList.add('hidden');

    purchase.changeIsOk = Math.random() < 0.5;
    var shown = purchase.changeGood;
    if (!purchase.changeIsOk) {
      var deltas = App.utils.shuffle([levelT.step, -levelT.step, 100, -100]);
      for (var k = 0; k < deltas.length; k++) {
        var m = purchase.changeGood + deltas[k];
        if (m > 0 && m !== purchase.changeGood) { shown = m; break; }
      }
      purchase.changeIsOk = shown === purchase.changeGood;
    }
    purchase.changeShown = decompose(shown);

    App.dinero.pintarFichas(tableShopEl, purchase.changeShown);
    tableShopEl.classList.remove('hidden');
    statementShopEl.textContent = App.i18n.t('paso3Enunciado')
      .replace('{pagado}', format(purchase.paid))
      .replace('{precio}', format(purchase.producto.priceCent));
    buttonsIfNo(answerStep3);
  }

  function resolveStep3() {
    var shown = purchase.changeShown.reduce(function (s, c) { return s + c; }, 0);
    var text = App.i18n.t(purchase.changeIsOk ? 'explicaChangeOk' : 'explicaChangeWrong')
      .replace('{bueno}', format(purchase.changeGood))
      .replace('{mostrado}', format(shown));
    text += ' ' + App.i18n.t(purchase.changeIsOk ? 'resolucionChangeOk' : 'resolucionChangeWrong');
    if (!purchase.changeIsOk) {
      /* The shopkeeper corrects it on the spot. */
      App.dinero.pintarFichas(tableShopEl, decompose(purchase.changeGood));
    }
    showTextShop(text);
    offerContinue(finishPurchase);
  }

  function answerStep3(btn, saidIf) {
    if (saidIf === purchase.changeIsOk) {
      App.feedback.success(feedbackShopEl);
      resolveStep3();
      return;
    }
    attemptsStep += 1;
    purchase.miss = true;
    btn.classList.add('encourage');
    btn.disabled = true;
    App.feedback.encourage(feedbackShopEl);
    if (attemptsStep === 1) {
      showTextShop(App.i18n.t('hintPaso3'));
      App.feedback.lockUntilAck(App.utils.$$('.btn-option', actionsShopEl), explanationShopWrap);
    } else {
      resolveStep3();
    }
  }

  function finishPurchase() {
    if (!purchase.miss) {
      hitsT += 1;
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      renderStars();
    }
    purchaseIdx += 1;
    if (purchaseIdx >= data().perRoundShop) endRound(hitsT, levelT);
    else newerPurchase();
  }

  /* ---- Eventos ---- */
  App.utils.$$('.card-tile-activity').forEach(function (btn) {
    btn.addEventListener('click', function () { abrirActivity(btn.getAttribute('data-actividad')); });
  });
  var btnBackMenuLevels = $('#btnBackMenuLevels');
  if (btnBackMenuLevels) btnBackMenuLevels.addEventListener('click', function () { show('menuScreen'); });
  var btnBackMenuFinal = $('#btnBackMenuFinal');
  if (btnBackMenuFinal) btnBackMenuFinal.addEventListener('click', function () { show('menuScreen'); });

  btnNextQuiz.addEventListener('click', nextQuiz);

  btnContinueShop.addEventListener('click', function () {
    var fn = alContinue;
    alContinue = null;
    if (fn) fn();
  });

  $('#repeatBtn').addEventListener('click', function () {
    if (cfgCurrent().esQuiz) startRoundQuiz(levelQ);
    else startRoundShop(levelT);
  });
  var btnOtherLevelFinal = $('#btnOtherLevelFinal');
  if (btnOtherLevelFinal) btnOtherLevelFinal.addEventListener('click', function () { abrirActivity(activityCurrent); });

  renderStars();
})();

