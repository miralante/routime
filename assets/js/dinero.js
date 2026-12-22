/* ==========================================================================
   Routime — Shared visual money (euros drawn with CSS)
   Exposes window.App.dinero: the coin/banknote catalog and the
   format/speech helpers used by the money tools (El Monedero, La
   Tienda). CSS classes (.money, .m5c … .b50e, .table-money) live in
   assets/css/components.css.
   Amounts are ALWAYS in cents (integers): avoids floating-point
   errors. Requires i18n.js (load after feedback.js, before the
   tool's strings.js).
   ========================================================================== */
(function () {
  'use strict';

  window.App = window.App || {};

  /* Module-specific texts (dinero.* namespace), the same way
     i18n.js does with core.* and feedback.*. */
  App.i18n.register({
    es: {
      dinero: {
        euros: { one: 'euro', other: 'euros' },
        centimos: 'céntimos',
        y: 'y',
        cts: 'cts',
        monedaDe: 'Moneda de {v}',
        billeteDe: 'Billete de {v}',
        monedaCountDe: { one: '1 moneda de {v}', other: '{n} monedas de {v}' },
        billeteCountDe: { one: '1 billete de {v}', other: '{n} billetes de {v}' }
      }
    },
    en: {
      dinero: {
        euros: { one: 'euro', other: 'euros' },
        centimos: 'cents',
        y: 'and',
        cts: 'cts',
        monedaDe: '{v} coin',
        billeteDe: '{v} banknote',
        monedaCountDe: { one: '1 coin of {v}', other: '{n} coins of {v}' },
        billeteCountDe: { one: '1 banknote of {v}', other: '{n} banknotes of {v}' }
      }
    }
  });

  /* Catalog: one entry per denomination (no 1 and 2 cent coins:
     cognitive load; amounts go in multiples of 5, like real-world
     rounding). The css class draws it via components.css. */
  var CATALOGO = [
    { cent: 5, tipo: 'moneda', css: 'm5c' },
    { cent: 10, tipo: 'moneda', css: 'm10c' },
    { cent: 20, tipo: 'moneda', css: 'm20c' },
    { cent: 50, tipo: 'moneda', css: 'm50c' },
    { cent: 100, tipo: 'moneda', css: 'm1e' },
    { cent: 200, tipo: 'moneda', css: 'm2e' },
    { cent: 500, tipo: 'billete', css: 'b5e' },
    { cent: 1000, tipo: 'billete', css: 'b10e' },
    { cent: 2000, tipo: 'billete', css: 'b20e' },
    { cent: 5000, tipo: 'billete', css: 'b50e' }
  ];

  function info(cent) {
    return CATALOGO.filter(function (d) { return d.cent === cent; })[0];
  }

  /* Number printed ON the token (inside the coin/banknote), so users
     can sum the money on the table by eye. The spoken label
     (aria-label, hint, breakdown) is `spoken()` — it stays verbose
     ("50 céntimos", "dos euros"). Keep this short: just the number,
     and only the unit when it adds clarity at a glance. */
  function label(cent) {
    if (cent >= 100) return (cent / 100) + ' €';
    return String(cent);
  }

  /* The decimal separator of the active language, read from Intl: ',' in Spanish, '.' in English. */
  function decimalSeparator() {
    var parts = new Intl.NumberFormat(App.i18n.lang()).formatToParts(1.5);
    for (var i = 0; i < parts.length; i++) if (parts[i].type === 'decimal') return parts[i].value;
    return ',';
  }

  /* "1,50 €" — amount with the active language's decimal separator. */
  function format(cent) {
    return (cent / 100).toFixed(2).replace('.', decimalSeparator()) + ' €';
  }

  /* "2 euros y 50 céntimos" — for speech and for hints. */
  function spoken(cent) {
    var e = Math.floor(cent / 100);
    var c = cent % 100;
    var textEuros = e + ' ' + App.i18n.t('dinero.euros', { count: e });
    var textCents = c + ' ' + App.i18n.t('dinero.centimos');
    if (e && c) return textEuros + ' ' + App.i18n.t('dinero.y') + ' ' + textCents;
    if (e) return textEuros;
    return textCents;
  }

  /* "Moneda de 2 euros" / "Billete de 5 euros" (aria label). */
  function aria(cent) {
    var key = info(cent).tipo === 'billete' ? 'dinero.billeteDe' : 'dinero.monedaDe';
    return App.i18n.t(key).replace('{v}', spoken(cent));
  }

  /* Creates the visual token (decorative span or interactive button). */
  function createCard(cent, interactiva) {
    var d = info(cent);
    var el = document.createElement(interactiva ? 'button' : 'span');
    if (interactiva) el.type = 'button';
    el.className = 'money ' + (d.tipo === 'billete' ? 'note' : 'coin') + ' ' + d.css;
    el.textContent = label(cent);
    return el;
  }

  /* Breaks an amount into tokens, largest to smallest (greedy). */
  function decompose(cent) {
    var piezas = [];
    var restante = cent;
    CATALOGO.slice().sort(function (a, b) { return b.cent - a.cent; }).forEach(function (d) {
      while (restante >= d.cent) {
        piezas.push(d.cent);
        restante -= d.cent;
      }
    });
    return piezas;
  }

  /* "2 monedas de 1 euro y 1 billete de 5 euros" — breakdown for
     explanations (rule 11), generated from the case itself. */
  function desglose(piezas) {
    var grupos = [];
    piezas.forEach(function (cent) {
      var g = grupos.filter(function (x) { return x.cent === cent; })[0];
      if (g) g.n += 1;
      else grupos.push({ cent: cent, n: 1 });
    });
    var partes = grupos.map(function (g) {
      var billete = info(g.cent).tipo === 'billete';
      var key = billete ? 'dinero.billeteCountDe' : 'dinero.monedaCountDe';
      return App.i18n.t(key, { count: g.n, n: g.n }).replace('{v}', spoken(g.cent));
    });
    if (partes.length === 1) return partes[0];
    return partes.slice(0, -1).join(', ') + ' ' + App.i18n.t('dinero.y') + ' ' + partes[partes.length - 1];
  }

  /* Paints decorative tokens inside a container (clears it first). */
  function paintCards(contenedor, piezas) {
    contenedor.innerHTML = '';
    (piezas || []).forEach(function (cent) {
      var ficha = createCard(cent, false);
      ficha.setAttribute('role', 'img');
      ficha.setAttribute('aria-label', aria(cent));
      contenedor.appendChild(ficha);
    });
  }

  window.App.dinero = {
    CATALOGO: CATALOGO,
    info: info,
    etiqueta: label,
    format: format,
    spoken: spoken,
    aria: aria,
    createCard: createCard,
    decompose: decompose,
    desglose: desglose,
    paintCards: paintCards
  };
})();
