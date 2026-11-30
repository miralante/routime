/* ============================================================
   Routime — The Shop (autonomy: using money in real
   life). Data in data.js. Shared visual money in
   assets/js/dinero.js (App.dinero). Three activities:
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

  var formatear = App.dinero.formatear;
  var hablado = App.dinero.hablado;
  var ariaMoney = App.dinero.aria;
  var createCard = App.dinero.crearFicha;
  var descomponer = App.dinero.descomponer;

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
  function azar(list) { return list[Math.floor(Math.random() * list.length)]; }
  function minuscula(name) { return name.charAt(0).toLowerCase() + name.slice(1); }

  /* ---- Pantallas ---- */
  var SCREENS = ['menuScreen', 'screenLevels', 'screenGameQuiz',
    'screenGameShop', 'endScreen'];
  function show(id) {
    SCREENS.forEach(function (p) { $('#' + p).classList.add('hidden'); });
    $('#' + id).classList.remove('hidden');
  }

  /* Amount distractors: close, different and positive. */
  function distractoresDe(correct, stepValue) {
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
  var enunciadoQuizEl = $('#enunciadoQuiz');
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
    var total = data().porRound;
    $('#progressQuizFill').style.width = (idxQ / total * 100) + '%';
    $('#progressQuizText').textContent = '';
  }

  function startRoundQuiz(level) {
    levelQ = level;
    idxQ = 0;
    hitsQ = 0;
    if (cfgCurrent().alIniciar) cfgCurrent().alIniciar();
    show('screenGameQuiz');
    renderQuiz();
  }

  function renderQuiz() {
    var cfg = cfgCurrent();
    instanceQ = cfg.generar(levelQ);
    attemptsQ = 0;
    resueltoQ = false;
    feedbackQuizEl.textContent = '';
    feedbackQuizEl.className = 'feedback';
    explanationQuizWrap.classList.add('hidden');
    explanationQuizEl.textContent = '';
    btnNextQuiz.classList.add('hidden');

    enunciadoQuizEl.textContent = cfg.enunciado(instanceQ);
    paintTableQuiz(cfg.mesa ? cfg.mesa(instanceQ) : null);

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
    keypadDisplay.textContent = keypadTyped === '' ? '' : formatear(parseInt(keypadTyped, 10));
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
    if (idxQ >= data().porRound) endRound(hitsQ, levelQ);
    else renderQuiz();
  }

  /* ============================================================
     Quiz activities configuration
     ============================================================ */
  var balanceQ = 0;      /* "What's left?": running balance of the sequence */
  var expenseIdxQ = 0;
  var week = null;   /* Weekly allowance: {saldo, objetivo, dia} */

  var ACTIVIDADES = {

    /* --- "What's left?" — chained subtraction of real expenses --- */
    keep: {
      esQuiz: true,
      /* The amount left is typed on a keypad: the answer is built, not picked. */
      keypad: true,
      correctCents: function (instance) { return instance.queda; },
      instruction: 'instructionKeep',
      progressKey: 'completadosQuedame',
      summary: 'summaryKeep',
      levels: function () { return data().importe.levels; },
      alIniciar: function () { balanceQ = 0; expenseIdxQ = 0; },
      generar: function (level) {
        /* Every 3 expenses a new sequence starts with a bill. */
        var candidatos = [];
        var filtrar = function () {
          return data().productos.filter(function (p) {
            return p.bucket === level.id && p.priceCent < balanceQ;
          });
        };
        if (expenseIdxQ % 3 === 0) balanceQ = azar([1000, 2000]);
        candidatos = filtrar();
        if (!candidatos.length) {
          /* Less left than the cheapest product: new bill. */
          balanceQ = azar([1000, 2000]);
          candidatos = filtrar();
        }
        expenseIdxQ += 1;
        var product = azar(candidatos);
        var queda = balanceQ - product.priceCent;
        var instance = {
          saldo: balanceQ,
          pictogram: product.pictogram,
          name: product.name,
          expense: product.priceCent,
          queda: queda,
          importes: App.utils.shuffle([queda].concat(distractoresDe(queda, level.step)))
        };
        balanceQ = queda;   /* the next expense starts from what is left */
        return instance;
      },
      enunciado: function (instance) {
        return instance.pictogram + ' ' + App.i18n.t('enunciadoKeep')
          .replace('{saldo}', formatear(instance.saldo))
          .replace('{name}', minuscula(instance.name))
          .replace('{gasto}', formatear(instance.expense));
      },
      mesa: function (instance) { return descomponer(instance.saldo); },
      options: function (instance) {
        return instance.importes.map(function (cent) {
          return { text: formatear(cent), correcta: cent === instance.queda };
        });
      },
      hint: function () { return App.i18n.t('hintKeep'); },
      explanation: function (instance, ok) {
        return App.i18n.t(ok ? 'explanationKeepOk' : 'explanationKeepAlmost')
          .replace('{saldo}', formatear(instance.saldo))
          .replace('{name}', instance.name)
          .replace('{gasto}', formatear(instance.expense))
          .replace('{queda}', formatear(instance.queda));
      }
    },

    /* --- Much or little? — sense of price --- */
    mucho: {
      esQuiz: true,
      instruction: 'instructionMucho',
      progressKey: 'completadosMucho',
      summary: 'summaryMucho',
      levels: function () { return data().mucho.levels; },
      generar: function (level) {
        var product = azar(data().productos);
        var esOk = Math.random() < 0.5;
        var shown = esOk ? product.priceCent : product.priceCent * level.mult;
        return {
          pictogram: product.pictogram,
          name: product.name,
          ref: product.priceCent,
          mostrado: shown,
          esOk: esOk
        };
      },
      enunciado: function (instance) {
        return instance.pictogram + ' ' + App.i18n.t('enunciadoMucho')
          .replace('{name}', instance.name)
          .replace('{mostrado}', formatear(instance.mostrado));
      },
      mesa: function () { return null; },
      /* Two options in fixed order (rule 11: max 3). */
      options: function (instance) {
        return [
          { text: App.i18n.t('thisOk'), correcta: instance.esOk },
          { text: App.i18n.t('esDemasiado'), correcta: !instance.esOk }
        ];
      },
      hint: function (instance) {
        return App.i18n.t('hintMucho').replace('{name}', minuscula(instance.name));
      },
      explanation: function (instance) {
        return App.i18n.t(instance.esOk ? 'explanationMuchoOk' : 'explanationMuchoWrong')
          .replace('{name}', minuscula(instance.name))
          .replace('{ref}', formatear(instance.ref))
          .replace('{mostrado}', formatear(instance.mostrado));
      }
    },

    /* --- Weekly allowance — budgeting with a goal --- */
    pay: {
      esQuiz: true,
      instruction: 'instruccionPaga',
      progressKey: 'completadosPaga',
      summary: 'resumenPaga',
      levels: function () { return data().importe.levels; },
      alIniciar: function () { week = null; },
      generar: function (level) {
        if (!week || week.day >= 6) {
          /* New week: 20 € allowance and Saturday's goal from the
             level's bucket (so the calculations respect rule 13). */
          var objectives = data().productos.filter(function (p) {
            return p.bucket === level.id && p.priceCent >= 300 && p.priceCent <= 1000;
          });
          week = { saldo: 2000, objective: azar(objectives), day: 0 };
        }
        week.day += 1;
        var instance;
        if (week.day === 6) {
          /* Saturday: the reward. It always fits by construction
             (only bought if there's still enough for the goal). */
          instance = {
            day: week.day,
            saldo: week.saldo,
            pictogram: week.objective.pictogram,
            name: week.objective.name,
            price: week.objective.priceCent,
            objective: week.objective,
            esSabado: true,
            sePuede: true,
            quedaria: week.saldo - week.objective.priceCent
          };
        } else {
          var tentaciones = data().productos.filter(function (p) {
            return p.bucket === level.id && p.priceCent < week.saldo && p !== week.objective;
          });
          var product = azar(tentaciones);
          var sePuede = (week.saldo - product.priceCent) >= week.objective.priceCent;
          instance = {
            day: week.day,
            saldo: week.saldo,
            pictogram: product.pictogram,
            name: product.name,
            price: product.priceCent,
            objective: week.objective,
            esSabado: false,
            sePuede: sePuede,
            quedaria: week.saldo - product.priceCent
          };
          /* The balance ALWAYS evolves based on the correct action:
             failing never ruins the week (rule 5). */
          if (sePuede) week.saldo -= product.priceCent;
        }
        return instance;
      },
      enunciado: function (instance) {
        var key = instance.esSabado ? 'enunciadoPaySabado' : 'enunciadoPayDay';
        return instance.pictogram + ' ' + App.i18n.t(key)
          .replace('{dia}', App.i18n.t('dia' + instance.day))
          .replace('{saldo}', formatear(instance.saldo))
          .replace('{name}', minuscula(instance.name))
          .replace('{precio}', formatear(instance.price));
      },
      mesa: function (instance) { return descomponer(instance.saldo); },
      options: function (instance) {
        return [
          { text: App.i18n.t('if'), correcta: instance.sePuede },
          { text: App.i18n.t('no'), correcta: !instance.sePuede }
        ];
      },
      hint: function (instance) {
        return App.i18n.t('hintPay').replace('{objetivo}', minuscula(instance.objective.name));
      },
      explanation: function (instance) {
        if (instance.esSabado) {
          return App.i18n.t('explanationPaySabado')
            .replace('{saldo}', formatear(instance.saldo))
            .replace('{name}', minuscula(instance.name))
            .replace('{precio}', formatear(instance.price))
            .replace('{queda}', formatear(instance.quedaria));
        }
        return App.i18n.t(instance.sePuede ? 'explanationPayIf' : 'explanationPayNo')
          .replace('{saldo}', formatear(instance.saldo))
          .replace('{name}', minuscula(instance.name))
          .replace('{precio}', formatear(instance.price))
          .replace('{queda}', formatear(instance.quedaria))
          .replace('{objetivo}', minuscula(instance.objective.name))
          .replace('{precioObjetivo}', formatear(instance.objective.priceCent));
      }
    },

    /* --- Is it trustworthy? — suspicious bargains (a lead-in to scams) --- */
    credit: {
      esQuiz: true,
      instruction: 'instructionCredit',
      progressKey: 'completadosFiar',
      summary: 'summaryCredit',
      levels: function () { return data().credit.levels; },
      generar: function (level) {
        /* Only products with a high reference price: the bargain is perceived
           as such (≥ 4.50 €). */
        var candidatos = data().productos.filter(function (p) { return p.priceCent >= 450; });
        var product = azar(candidatos);
        var esFiable = Math.random() < 0.5;
        var shown = product.priceCent;
        if (!esFiable) {
          shown = Math.max(5, Math.round(product.priceCent / level.div / 5) * 5);
        }
        return {
          pictogram: product.pictogram,
          name: product.name,
          ref: product.priceCent,
          mostrado: shown,
          esFiable: esFiable,
          contexto: 1 + Math.floor(Math.random() * 3)
        };
      },
      enunciado: function (instance) {
        return instance.pictogram + ' ' + App.i18n.t('enunciadoCredit')
          .replace('{contexto}', App.i18n.t('contextoFiar' + instance.contexto))
          .replace('{name}', minuscula(instance.name))
          .replace('{precio}', formatear(instance.mostrado));
      },
      mesa: function () { return null; },
      options: function (instance) {
        return [
          { text: App.i18n.t('pareceCredit'), correcta: instance.esFiable },
          { text: App.i18n.t('sospechoso'), correcta: !instance.esFiable }
        ];
      },
      hint: function (instance) {
        return App.i18n.t('hintCredit').replace('{name}', minuscula(instance.name));
      },
      explanation: function (instance) {
        return App.i18n.t(instance.esFiable ? 'explanationCreditOk' : 'explanationCreditWrong')
          .replace('{name}', instance.name)
          .replace('{ref}', formatear(instance.ref))
          .replace('{mostrado}', formatear(instance.mostrado));
      }
    },

    /* --- A purchase — its own 3-step engine --- */
    shop: {
      esQuiz: false,
      instruction: 'instructionShop',
      progressKey: 'completadosTienda',
      summary: 'summaryShop',
      levels: function () { return data().importe.levels; }
    }
  };

  /* ============================================================
     Menu, levels and end (shared)
     ============================================================ */
  function abrirActivity(id) {
    activityCurrent = id;
    var cfg = cfgCurrent();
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
    var total = cfg.esQuiz ? data().porRound : data().porRoundShop;
    $('#endSummary').textContent = App.i18n.t('roundSummary').replace('{hits}', hits).replace('{total}', total);
if ($('#transfer')) $('#transfer').textContent = '';
    show('endScreen');
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ============================================================
     A purchase — 3-step engine
     ============================================================ */
  var enunciadoShopEl = $('#enunciadoShop');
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

  function generarShopping(level) {
    var bucket = data().productos.filter(function (p) { return p.bucket === level.id; });
    var llega = Math.random() < 0.5;
    var product, alternativo, total;
    if (llega) {
      product = azar(bucket);
      alternativo = null;
      total = product.priceCent + azar([0, 100, 200, 500]);
    } else {
      /* The wallet isn't enough for 'producto', but is enough for a
         cheaper one (frustration-free resolution). */
      var ordenados = bucket.slice().sort(function (a, b) { return a.priceCent - b.priceCent; });
      product = azar(ordenados.slice(1));
      var baratos = ordenados.filter(function (x) { return x.priceCent < product.priceCent; });
      alternativo = azar(baratos);
      var gap = product.priceCent - alternativo.priceCent;
      /* Better with some leftover: this way the change step is
         also practiced in the "not enough" branch. */
      var extras = [level.step, 100, 200].filter(function (e) { return e < gap; });
      total = alternativo.priceCent + (extras.length ? azar(extras) : 0);
    }
    return {
      producto: product,
      alternativo: alternativo,
      llega: llega,
      monedero: App.utils.shuffle(descomponer(total)),
      enCounter: [],
      pagado: 0,
      changeBueno: 0,
      changeMostrado: [],
      changeEsOk: true,
      miss: false
    };
  }

  function totalMonedero() {
    return purchase.monedero.reduce(function (s, c) { return s + c; }, 0);
  }
  function totalCounter() {
    return purchase.enCounter.reduce(function (s, c) { return s + c; }, 0);
  }

  function paintProgressShop() {
    var total = data().porRoundShop;
    $('#progressShopFill').style.width = (purchaseIdx / total * 100) + '%';
    $('#progressShopText').textContent = '';
  }

  /* The sign shows the product being bought: its picture, and its name and price. */
  function paintSign() {
    $('#productoShop').textContent = purchase.producto.pictogram;
    $('#priceShop').textContent = purchase.producto.name + ' · ' + formatear(purchase.producto.priceCent);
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

  function ofrecerContinue(fn) {
    alContinue = fn;
    actionsShopEl.innerHTML = '';
    btnContinueShop.classList.remove('hidden');
    btnContinueShop.focus();
  }

  function buttonsIfNo(alResponder) {
    actionsShopEl.innerHTML = '';
    [{ key: 'if', value: true }, { key: 'no', value: false }].forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = App.i18n.t(op.key);
      btn.addEventListener('click', function () { alResponder(btn, op.value); });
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
    purchase = generarShopping(levelT);
    paintProgressShop();
    renderStars();
    montarPaso1();
  }

  /* ---- Step 1: is there enough? ---- */
  function montarPaso1() {
    clearStepShop();
    paintSign();
    zonePayEl.classList.add('hidden');
    App.dinero.pintarFichas(tableShopEl, purchase.monedero);
    tableShopEl.classList.remove('hidden');
    var text = App.i18n.t('paso1Enunciado')
      .replace('{name}', purchase.producto.name)
      .replace('{precio}', formatear(purchase.producto.priceCent));
    enunciadoShopEl.textContent = text;
    buttonsIfNo(responderPaso1);
  }

  function resolvePaso1() {
    var key = purchase.llega ? 'explicaLlega' : 'explicaNoLlega';
    var text = App.i18n.t(key)
      .replace('{total}', formatear(totalMonedero()))
      .replace('{precio}', formatear(purchase.producto.priceCent));
    if (!purchase.llega) {
      text += ' ' + App.i18n.t('resolucionNoLlega')
        .replace('{name}', minuscula(purchase.alternativo.name))
        .replace('{precio}', formatear(purchase.alternativo.priceCent));
    }
    showTextShop(text);
    ofrecerContinue(function () {
      if (!purchase.llega) {
        purchase.producto = purchase.alternativo;   /* you choose the cheap one */
      }
      montarPaso2();
    });
  }

  function responderPaso1(btn, dijoIf) {
    if (dijoIf === purchase.llega) {
      App.feedback.success(feedbackShopEl);
      resolvePaso1();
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
      resolvePaso1();
    }
  }

  /* ---- Paso 2: paga (monedero finito) ---- */
  function montarPaso2() {
    clearStepShop();
    paintSign();
    enunciadoShopEl.textContent = App.i18n.t('paso2Enunciado')
      .replace('{precio}', formatear(purchase.producto.priceCent));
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
    purchase.monedero.forEach(function (cent, i) {
      var btn = createCard(cent, true);
      btn.setAttribute('aria-label', ariaMoney(cent));
      btn.addEventListener('click', function () {
        purchase.monedero.splice(i, 1);
        purchase.enCounter.push(cent);
        paintPay();
      });
      tableShopEl.appendChild(btn);
    });
    counterEl.innerHTML = '';
    purchase.enCounter.forEach(function (cent, i) {
      var btn = createCard(cent, true);
      btn.setAttribute('aria-label', App.i18n.t('ariaRemoveDelCounter').replace('{d}', ariaMoney(cent)));
      btn.addEventListener('click', function () {
        purchase.enCounter.splice(i, 1);
        purchase.monedero.push(cent);
        paintPay();
      });
      counterEl.appendChild(btn);
    });
    $('#totalCounter').textContent = '';
  }

  function pay() {
    var priceValue = purchase.producto.priceCent;
    var puesto = totalCounter();
    if (puesto < priceValue) {
      attemptsStep += 1;
      purchase.miss = true;
      App.feedback.encourage(feedbackShopEl);
      var text = attemptsStep === 1 ? App.i18n.t('faltaDinero1') :
        App.i18n.t('faltaDinero2').replace('{dif}', hablado(priceValue - puesto));
      showTextShop(text);
      return;
    }
    purchase.pagado = puesto;
    purchase.changeBueno = puesto - priceValue;
    App.feedback.success(feedbackShopEl);
    if (purchase.changeBueno === 0) {
      /* Exact payment: no change to check. */
      showTextShop(App.i18n.t('paymentJusto'));
      ofrecerContinue(finishPurchase);
      return;
    }
    montarPaso3();
  }

  /* ---- Step 3: is the change correct? ---- */
  function montarPaso3() {
    clearStepShop();
    $('#cartelProducto').classList.add('hidden');
    zonePayEl.classList.add('hidden');

    purchase.changeEsOk = Math.random() < 0.5;
    var shown = purchase.changeBueno;
    if (!purchase.changeEsOk) {
      var deltas = App.utils.shuffle([levelT.step, -levelT.step, 100, -100]);
      for (var k = 0; k < deltas.length; k++) {
        var m = purchase.changeBueno + deltas[k];
        if (m > 0 && m !== purchase.changeBueno) { shown = m; break; }
      }
      purchase.changeEsOk = shown === purchase.changeBueno;
    }
    purchase.changeMostrado = descomponer(shown);

    App.dinero.pintarFichas(tableShopEl, purchase.changeMostrado);
    tableShopEl.classList.remove('hidden');
    enunciadoShopEl.textContent = App.i18n.t('paso3Enunciado')
      .replace('{pagado}', formatear(purchase.pagado))
      .replace('{precio}', formatear(purchase.producto.priceCent));
    buttonsIfNo(responderPaso3);
  }

  function resolvePaso3() {
    var shown = purchase.changeMostrado.reduce(function (s, c) { return s + c; }, 0);
    var text = App.i18n.t(purchase.changeEsOk ? 'explicaChangeOk' : 'explicaChangeWrong')
      .replace('{bueno}', formatear(purchase.changeBueno))
      .replace('{mostrado}', formatear(shown));
    text += ' ' + App.i18n.t(purchase.changeEsOk ? 'resolucionChangeOk' : 'resolucionChangeWrong');
    if (!purchase.changeEsOk) {
      /* The shopkeeper corrects it on the spot. */
      App.dinero.pintarFichas(tableShopEl, descomponer(purchase.changeBueno));
    }
    showTextShop(text);
    ofrecerContinue(finishPurchase);
  }

  function responderPaso3(btn, dijoIf) {
    if (dijoIf === purchase.changeEsOk) {
      App.feedback.success(feedbackShopEl);
      resolvePaso3();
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
      resolvePaso3();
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
    if (purchaseIdx >= data().porRoundShop) endRound(hitsT, levelT);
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
  var btnEnunciadoQuiz = $('#btnEnunciadoQuiz');
  if (btnEnunciadoQuiz) btnEnunciadoQuiz.addEventListener('click', function () {
    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(enunciadoQuizEl.textContent);
  });

  btnContinueShop.addEventListener('click', function () {
    var fn = alContinue;
    alContinue = null;
    if (fn) fn();
  });
  var btnEnunciadoShop = $('#btnEnunciadoShop');
  if (btnEnunciadoShop) btnEnunciadoShop.addEventListener('click', function () {
    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(enunciadoShopEl.textContent);
  });

  $('#repeatBtn').addEventListener('click', function () {
    if (cfgCurrent().esQuiz) startRoundQuiz(levelQ);
    else startRoundShop(levelT);
  });
  var btnOtherLevelFinal = $('#btnOtherLevelFinal');
  if (btnOtherLevelFinal) btnOtherLevelFinal.addEventListener('click', function () { abrirActivity(activityCurrent); });

  renderStars();
})();

