/*
 * BHD Currency v3
 * https://design.bhd.om/currency.js
 *
 * Canonical OMR (Omani Rial) formatter. Inlines the OFFICIAL Omani Rial sign
 * (Central Bank of Oman, 2025) as an SVG with fill=currentColor so the
 * symbol inherits the surrounding text colour (works in dark mode, brand
 * accents, etc.). NOT the generic Arabic Rial ligature ﷼ — that reads as
 * Saudi/Iranian/Yemeni Rial to a designer.
 *
 * Symbol always on the LEFT of the number. 3-decimal precision per Omani
 * banking convention (1 OMR = 1000 baisa).
 *
 * Usage (inline):
 *   element.innerHTML = BHDCurrency.formatOMR(1250.5);
 *
 * Usage (declarative, hydrates on DOMContentLoaded):
 *   <span data-bhd-omr="1250.5"></span>
 *
 * Locale-aware digits:
 *   BHDCurrency.formatOMR(100, { locale: 'ar-OM' })
 *
 * Legacy markup support: any pre-existing <span class="bhd-omr__sym"></span>
 * (empty, no inner content) on the page is auto-hydrated with the inline SVG.
 */
(function () {
  // Official Omani Rial sign (Bold), Central Bank of Oman, cbo.gov.om/omrsymbol. viewBox 0 0 355 232.84.
  // fill="currentColor" so colour inherits from parent.
  var OMR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 355 232.84" fill="currentColor" aria-hidden="true" focusable="false"><path d="M146.2 114.64c-6.5-11.2-11.8-23.3-14.1-36.1c-1.6-9-1.4-18.5 0.3-27.7c6.8-5 14.8-8.3 23.6-9.5c8.7-1.2 17.1-0.4 25.2 3c8.5 3.5 16 9.1 22.8 15.1c7.6 6.8 20.8 22.4 20.8 22.4l23.5-40.7c-8.8-11-18.4-21.6-29.9-29.8c-5.7-4.1-12-7.6-18.8-9.6c-6.4-1.9-12.9-2.1-19.4-1.3c-11.4 1.4-22.2 6.3-30.2 14.5c-6.5 6.6-32.9 50-37.4 63.4c-3.7 11-5.6 23.1-4.7 34.6c0 0.5 0 1 0.2 1.5h-39.8l-23.5 40.7h77.9c7.8 13.5 17.6 26 28.7 37h-127.9l-23.5 40.7h286.7l23.5-40.7h-62.5c-26.1-3.5-50.1-19.2-68.9-37h152.7l23.5-40.7h-208.7v0.2Z"/></svg>';

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function formatNumber(value, locale, decimals) {
    var n = Number(value);
    if (!isFinite(n)) return '—';
    var opts = { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
    try {
      return new Intl.NumberFormat(locale || 'en-OM', opts).format(n);
    } catch (e) {
      return n.toFixed(decimals);
    }
  }

  function formatOMR(value, opts) {
    opts = opts || {};
    var decimals = typeof opts.decimals === 'number' ? opts.decimals : 3;
    var locale = opts.locale;
    if (!locale && typeof document !== 'undefined') {
      var langAttr = document.documentElement.getAttribute('lang') || '';
      locale = langAttr.indexOf('ar') === 0 ? 'ar-OM' : 'en-OM';
    }
    var n = formatNumber(value, locale, decimals);
    var classes = ['bhd-omr'];
    if (opts.brand)  classes.push('bhd-omr--brand');
    if (opts.pill)   classes.push('bhd-omr--pill');
    if (opts.size === 'xs') classes.push('bhd-omr--xs');
    return '<span class="' + classes.join(' ') + '">' +
             '<span class="bhd-omr__sym" role="img" aria-label="OMR">' + OMR_SVG + '</span>' +
             '<bdi>' + escapeHtml(n) + '</bdi>' +
           '</span>';
  }

  // Inject the inline SVG into any empty .bhd-omr__sym spans found on the
  // page. This covers both Astro/EJS templates that emit
  // <span class="bhd-omr__sym" role="img" aria-label="OMR"></span> and any
  // other consumer that doesn't render its own SVG.
  function hydrateSymbols(root) {
    root = root || document;
    var syms = root.querySelectorAll('.bhd-omr__sym');
    for (var i = 0; i < syms.length; i++) {
      var el = syms[i];
      // Skip if already populated (contains an <svg>).
      if (el.querySelector('svg')) continue;
      // If the span still has the wrong legacy character (e.g. ﷼) inside,
      // wipe it before injecting the official SVG.
      el.innerHTML = OMR_SVG;
    }
  }

  function hydrateData(root) {
    root = root || document;
    var nodes = root.querySelectorAll('[data-bhd-omr]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var val = el.getAttribute('data-bhd-omr');
      var opts = {};
      if (el.hasAttribute('data-bhd-omr-decimals')) opts.decimals = parseInt(el.getAttribute('data-bhd-omr-decimals'), 10);
      if (el.hasAttribute('data-bhd-omr-locale'))   opts.locale = el.getAttribute('data-bhd-omr-locale');
      if (el.hasAttribute('data-bhd-omr-brand'))    opts.brand = true;
      if (el.hasAttribute('data-bhd-omr-pill'))     opts.pill = true;
      if (el.hasAttribute('data-bhd-omr-size'))     opts.size = el.getAttribute('data-bhd-omr-size');
      el.innerHTML = formatOMR(val, opts);
    }
  }

  function hydrate(root) {
    hydrateData(root);
    hydrateSymbols(root);
  }

  window.BHDCurrency = {
    OMR_SVG: OMR_SVG,
    formatOMR: formatOMR,
    hydrate: hydrate,
    hydrateSymbols: hydrateSymbols
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { hydrate(); });
    } else {
      hydrate();
    }
  }
})();
