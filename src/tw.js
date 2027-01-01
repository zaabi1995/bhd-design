/*!
 * BHD-Group Tailwind drop-in  -  https://design.bhd.om/tw.js
 * One tag = Tailwind v4 + a brand theme. Pick the brand with data-brand:
 *   <script src="https://design.bhd.om/tw.js" data-brand="cupsbyaa"></script>   (default bhd)
 * bhd = BHD Group, bhd-printing = BHD Printing & Designing, bhd-designing = BHD Designing, bhd-digital = BHD Digital & Technology.
 * Exposes per brand: bg-primary/text-primary/ring-primary, bg-brand-50..950, font-sans (bhd also bg-bhd-*).
 * These four also have font-head and the colours by name: bg-wall text-wall-head, text-link, border-line, bg-quiet.
 * PROTOTYPES/internal only (runtime compile). Production: build with themes/<brand>.css.
 */
(function () {
  var BRANDS = {
    bhd:{ primary:'#0a4d8c', font:"\"Plus Jakarta Sans\",\"Noto Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap', on:"#ffffff", head:"\"Plus Jakarta Sans\",\"Noto Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", letters:"normal", alias:{50:'#f3f6f9',100:'#e6edf4',200:'#c2d2e2',300:'#91afcb',400:'#5482ae',500:'#0a4d8c',600:'#09447b',700:'#073765',800:'#0c3560',900:'#04203b',950:'#031424'}, colors:{'deep-blue':'#0a4d8c',yellow:'#ffb500',sky:'#0095d9',green:'#00855f',purple:'#824598',ink:'#0f172a',paper:'#f5efe3',white:'#ffffff',page:'#ffffff','ink-soft':'#6a6f7b',line:'#d9dadd',quiet:'#f5efe3',main:'#0a4d8c',link:'#0a4d8c','link-visited':'#0c3560',button:'#0a4d8c','button-text':'#ffffff',wall:'#0a4d8c','wall-head':'#ffffff','wall-text':'#ffffff'}, scale:{50:'#f3f6f9',100:'#e6edf4',200:'#c2d2e2',300:'#91afcb',400:'#5482ae',500:'#0a4d8c',600:'#09447b',700:'#073765',800:'#0c3560',900:'#04203b',950:'#031424'} },
    'bhd-printing':{ primary:'#0076ab', font:"\"CodecPro\",\"Hagrid Text Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Hagrid+Arabic:wght@800&family=CodecPro:wght@400;700&family=Hagrid+Text+Arabic:wght@500;700&display=swap', on:"#ffffff", head:"\"Hagrid Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", letters:"\"ss03\"", colors:{sky:'#0095d9',magenta:'#d0106f',yellow:'#ffb500',black:'#1c1d21',white:'#ffffff',page:'#ffffff',ink:'#1c1d21','ink-soft':'#55565b',line:'#dbdbdb',quiet:'#e6f4fb',main:'#0095d9',link:'#0076ab','link-visited':'#0d4e6d',button:'#0076ab','button-text':'#ffffff',wall:'#0095d9','wall-head':'#ffffff','wall-text':'#1c1d21'}, scale:{50:'#f2f8fb',100:'#e6f1f7',200:'#bfddea',300:'#8cc1d9',400:'#0095d9',500:'#0076ab',600:'#006896',700:'#00557b',800:'#0d4e6d',900:'#003248',950:'#001f2c'} },
    'bhd-designing':{ primary:'#00855f', font:"\"Plus Jakarta Sans\",\"Noto Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap', on:"#ffffff", head:"\"Plus Jakarta Sans\",\"Noto Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", letters:"normal", colors:{green:'#00855f',yellow:'#ffb500',ink:'#0f172a',white:'#ffffff',page:'#ffffff','ink-soft':'#6a6f7b',line:'#d9dadd',quiet:'#e6f3ef',main:'#00855f',link:'#00855f','link-visited':'#075447',button:'#00855f','button-text':'#ffffff',wall:'#00855f','wall-head':'#ffffff','wall-text':'#ffffff'}, scale:{50:'#f2f9f7',100:'#e6f3ef',200:'#bfe0d7',300:'#8cc8b7',400:'#4caa8f',500:'#00855f',600:'#007554',700:'#006044',800:'#075447',900:'#003828',950:'#002319'} },
    'bhd-digital':{ primary:'#824598', font:"\"Plus Jakarta Sans\",\"Noto Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&display=swap', on:"#ffffff", head:"\"Plus Jakarta Sans\",\"Noto Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", letters:"normal", colors:{purple:'#824598',yellow:'#ffb500',sky:'#0095d9',ink:'#0f172a',white:'#ffffff',page:'#ffffff','ink-soft':'#6a6f7b',line:'#d9dadd',quiet:'#f2ecf5',main:'#824598',link:'#824598','link-visited':'#4e3066',button:'#824598','button-text':'#ffffff',wall:'#824598','wall-head':'#ffffff','wall-text':'#ffffff'}, scale:{50:'#f9f6fa',100:'#f2ecf5',200:'#e0d0e5',300:'#c7abd1',400:'#a87db7',500:'#824598',600:'#723d86',700:'#5e326d',800:'#4e3066',900:'#371d40',950:'#221228'} },
    cupsbyaa:{ primary:'#E55E99', font:"Inter,ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Inter:wght@400;500;600;700&display=swap', scale:{50:'#fdeef5',100:'#fbd9e9',200:'#f7b3d3',300:'#f08bbb',400:'#ec74ab',500:'#E55E99',600:'#d83f82',700:'#b82d68',800:'#932454',900:'#771e45',950:'#470f29'} },
    hosn:{ primary:'#0F3355', font:"\"Arsenica Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", scale:{50:'#f3f5f6',100:'#e7ebee',200:'#c3ccd4',300:'#93a3b2',400:'#577088',500:'#0F3355',600:'#0d2d4b',700:'#0b253d',800:'#081d30',900:'#061524',950:'#040d16'} },
    mithaq:{ primary:'#155340', font:"Inter,\"IBM Plex Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Inter:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;500;700&display=swap', scale:{50:'#f3f6f5',100:'#e8eeec',200:'#c4d4cf',300:'#96b2a9',400:'#5b8779',500:'#155340',600:'#124938',700:'#0f3c2e',800:'#0c2e24',900:'#09231b',950:'#051611'} },
    fencing:{ primary:'#1e8439', font:"Cairo,ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Cairo:wght@400;500;600;700&display=swap', scale:{50:'#f4f9f5',100:'#e8f3eb',200:'#c7e0ce',300:'#9ac8a6',400:'#62a974',500:'#1e8439',600:'#1a7432',700:'#165f29',800:'#114a20',900:'#0d3718',950:'#08220f'} },
    paperandpen:{ primary:'#172e50', font:"\"DM Sans\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=DM+Sans:wght@400;500;600;700&display=swap', scale:{50:'#f3f5f6',100:'#e8eaee',200:'#c5cbd3',300:'#97a1b0',400:'#5d6d84',500:'#172e50',600:'#142846',700:'#11213a',800:'#0d1a2d',900:'#0a1322',950:'#060c15'} },
    arabian:{ primary:'#c2410c', font:"\"DM Sans\",\"IBM Plex Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Fraunces:wght@400&family=DM+Sans:wght@400;700&family=Amiri:wght@400&family=IBM+Plex+Sans+Arabic:wght@400;700&display=swap', head:"Fraunces,Amiri,Georgia,serif", colors:{main:'#0f5c46'}, scale:{50:'#fcf6f3',100:'#f9ece7',200:'#f0d0c2',300:'#e4aa92',400:'#d47a55',500:'#c2410c',600:'#ab390b',700:'#8c2f09',800:'#6d2407',900:'#511b05',950:'#321103'} },
    dardasha:{ primary:'#7b52f5', font:"Inter,\"IBM Plex Sans Arabic\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Inter:wght@400;500;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap', scale:{50:'#f8f6fe',100:'#f2eefe',200:'#ded4fc',300:'#c4b1fa',400:'#a386f8',500:'#7b52f5',600:'#6c48d8',700:'#593bb0',800:'#452e89',900:'#342267',950:'#201540'} },
    cardify:{ primary:'#2563eb', font:"\"Plus Jakarta Sans\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap', scale:{50:'#f4f7fe',100:'#e9effd',200:'#c8d8fa',300:'#9db9f6',400:'#6692f1',500:'#2563eb',600:'#2157cf',700:'#1b47a9',800:'#153784',900:'#102a63',950:'#0a1a3d'} },
    reachscreens:{ primary:'#1e3a5f', font:"\"DM Sans\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=DM+Sans:wght@400;500;600;700&display=swap', scale:{50:'#f4f5f7',100:'#e8ebef',200:'#c7ced7',300:'#9aa6b7',400:'#62758f',500:'#1e3a5f',600:'#1a3354',700:'#162a44',800:'#112035',900:'#0d1828',950:'#080f19'} },
    splitty:{ primary:'#0B72D8', font:"\"Plus Jakarta Sans\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap', scale:{50:'#f3f8fd',100:'#e7f1fb',200:'#c2dcf5',300:'#91c0ed',400:'#549ce4',500:'#0B72D8',600:'#0a64be',700:'#08529c',800:'#064079',900:'#05305b',950:'#031e38'} },
    almaha:{ primary:'#A6843A', font:"\"The Year of The Camel\",ui-sans-serif,system-ui,-apple-system,\"Helvetica Neue\",Arial,sans-serif", fontUrl:'https://fonts.bhd.om/css2?family=The+Year+of+The+Camel:wght@400;500;600;700&display=swap', scale:{50:'#faf7f0',100:'#f2ebda',200:'#e9dfcf',300:'#d9c9a3',400:'#c2a56a',500:'#A6843A',600:'#957633',700:'#79602a',800:'#5f4c22',900:'#4a3b1b',950:'#2a2110'} }
  };
  var me = document.currentScript;
  var name = (me && me.dataset.brand) ? me.dataset.brand.toLowerCase() : 'bhd';
  var b = BRANDS[name] || BRANDS.bhd;
  var head = document.head || document.getElementsByTagName('head')[0];
  if (b.fontUrl && !document.querySelector('link[data-bhd-fonts="'+name+'"]')) {
    var f = document.createElement('link');
    f.rel='stylesheet'; f.setAttribute('data-bhd-fonts',name); f.href=b.fontUrl; head.appendChild(f);
  }
  if (!document.querySelector('style[data-bhd-theme]')) {
    var L=['@theme {'], k;
    for (k in b.scale) L.push('  --color-brand-'+k+':'+b.scale[k]+';');
    for (k in b.alias) L.push('  --color-bhd-'+k+':'+b.alias[k]+';');
    for (k in b.colors) L.push('  --color-'+k+':'+b.colors[k]+';');
    L.push('  --color-primary:'+b.primary+';'); L.push('  --color-primary-foreground:'+(b.on||'#ffffff')+';');
    if (b.font) L.push('  --font-sans:'+b.font+';');
    if (b.letters) L.push('  --font-sans--font-feature-settings:'+b.letters+';');
    if (b.head) L.push('  --font-head:'+b.head+';');
    L.push('}');
    var t=document.createElement('style');
    t.type='text/tailwindcss'; t.setAttribute('data-bhd-theme',name); t.textContent=L.join('\n'); head.appendChild(t);
  }
  if (!document.querySelector('script[data-bhd-tw-engine]')) {
    var s=document.createElement('script');
    s.src='https://design.bhd.om/tailwind-browser.js'; s.setAttribute('data-bhd-tw-engine',''); head.appendChild(s);
  }
})();
