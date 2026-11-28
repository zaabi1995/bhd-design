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
  // Official Omani Rial sign (Medium), Central Bank of Oman, cbo.gov.om/omrsymbol. viewBox 0 0 346.4 232.4.
  // fill="currentColor" so colour inherits from parent.
  var OMR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 346.4 232.4" fill="currentColor" aria-hidden="true" focusable="false"><path d="M142.2 129.1c-0.8-1.3-1.7-2.7-2.5-4c-7.6-12.7-13.9-26.6-16.4-41.2c-2.3-13.2-1-27.5 3.2-40.5c8.7-8.9 20-14.7 32.6-16.4c9.3-1.2 18.3-0.3 27 3.3c8.9 3.8 16.9 9.6 24.1 16c8.2 7.3 22.3 24.1 22.3 24.1l15-26c-9.4-11.8-19.8-23.1-32.1-31.9c-6.1-4.3-12.7-8-19.8-10.2c-6.8-2.1-13.8-2.3-20.9-1.4c-12.3 1.5-23.8 6.8-32.6 15.7c-5.4 5.5-9.3 12-13.2 18.7c-6 10.3-12.8 20.6-16.8 32c-4.1 11.6-5.9 24.6-4.8 36.9c0.8 8.6 3.1 17 6.3 25h-53.8l-15 26h82.1c10.3 16.3 23.4 31 37.9 43.5c3.1 2.7 6.3 5.3 9.6 7.7h-159.4l-15 26h286.6l15-26h-50.8c-30.4-2.6-58.3-20.9-79.7-41.6c-3.2-3.1-6.3-6.3-9.3-9.6h169.5l15.1-26h-204.4h0.2ZM130.5 33.3c0.2-0.4 0.4-0.7 0.5-1.1c3.1-6.2 8.5-12.7-2.3 5.2c0.6-1.4 1.2-2.7 1.8-4.1Z"/></svg>';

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
