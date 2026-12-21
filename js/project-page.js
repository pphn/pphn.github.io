/* js/project-page.js — renders one project page from js/projects-data.js */
(function () {
  'use strict';
  const P = window.PPHN_PROJECTS || [];
  const slug = document.body.dataset.slug;
  const idx = P.findIndex(x => x.slug === slug);
  const app = document.getElementById('app');
  if (idx < 0) {
    app.innerHTML = '<div class="wrap" style="padding:9rem 0"><p>Project not found. <a href="../projects.html" style="color:var(--gold)">All projects</a></p></div>';
    return;
  }
  const p = P[idx], prev = P[idx - 1], next = P[idx + 1];
  let isMM = localStorage.getItem('pphn_lang') === 'mm';
  let projectPhotos = [];
  let photosLoaded = false;
  let hasCover = false;
  let photoLoadError = false;
  const L = (en, mm) => (isMM && mm) ? mm : en;
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  /* image slot: file path stays visible until the real photo loads */
  const ph = (rel, alt, eager) =>
    `<div class="ph" data-path="${rel}"><img src="../${rel}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.style.display='none';this.parentNode.dataset.err='1'"></div>`;

  let heroImg = null;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: .08 });

  function videoBlock() {
    const v = p.video;
    if (!v || !v.id) return '';
    return `<div class="video reveal" data-id="${esc(v.id)}" role="button" tabindex="0" aria-label="Play video" style="background-image:url(https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg)"><span class="play">▶</span><span class="vt">${esc(v.title || 'Watch')}</span></div>`;
  }

  async function loadProjectPhotos() {
    const url = `https://api.github.com/repos/pphn/pphn.github.io/contents/photos/projects/${encodeURIComponent(p.slug)}?ref=main`;
    try {
      const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error(`GitHub photo listing failed (${response.status})`);
      const files = await response.json();
      if (!Array.isArray(files)) throw new Error('GitHub returned an invalid photo listing');
      hasCover = files.some(file => file.type === 'file' && file.name === 'cover.jpg');
      projectPhotos = files
        .filter(file => file.type === 'file' && typeof file.name === 'string')
        .map(file => {
          const match = file.name.match(/^([1-9]\d*)\.jpg$/i);
          return match ? { number: Number(match[1]), filename: file.name } : null;
        })
        .filter(photo => photo && Number.isSafeInteger(photo.number))
        .sort((a, b) => a.number - b.number);
    } catch (error) {
      console.error(`Unable to load photos for project "${p.slug}"`, error);
      photoLoadError = true;
    }
    photosLoaded = true;
    render();
  }

  function render() {
    const base = 'photos/projects/' + p.slug + '/';
    const sizes = ['full', 'half', 'half', 'third', 'third', 'third'];
    const figs = projectPhotos.map((photo, k) => {
      const cap = (p.captions && p.captions[photo.number - 1]) || '';
      return `<figure class="fig s-${sizes[k % sizes.length]} reveal" data-k="${photo.number}" data-cap="${esc(cap)}">${ph(base + photo.filename, cap || `${p.name} — photo ${photo.number}`)}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
    }).join('');
    const photoStatus = photoLoadError
      ? `<p class="photo-state" role="alert">${L('Unable to load the project photo list. Reload this page to try again.', 'ပရောဂျက်ဓာတ်ပုံစာရင်းကို ဖွင့်မရပါ။ ထပ်မံကြိုးစားရန် ဤစာမျက်နှာကို ပြန်ဖွင့်ပါ။')}</p>`
      : !photosLoaded
        ? `<p class="photo-state" role="status">${L('Loading project photos…', 'ပရောဂျက်ဓာတ်ပုံများကို ဖွင့်နေသည်…')}</p>`
        : projectPhotos.length === 0
          ? `<p class="photo-state">${L('No project photos yet. Upload 1.jpg, 2.jpg, and so on to this project’s folder.', 'ပရောဂျက်ဓာတ်ပုံ မရှိသေးပါ။ ဤဖိုလ်ဒါထဲသို့ 1.jpg၊ 2.jpg စသည်ဖြင့် တင်ပါ။')}</p>`
          : '';
    const links = (p.links || []).map(l => l.url
      ? `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`
      : `<span style="opacity:.55">${esc(l.label)}</span>`).join('<br>') || '—';

    app.innerHTML = `
    <header class="hero" style="--focus:${p.focus || 'center'}">
      ${photosLoaded && hasCover ? ph(base + 'cover.jpg', p.name, true) : ''}
      <div class="hero-in">
        <div class="ch">${L('CHAPTER', 'အခန်း')} ${pad(idx + 1)} / ${pad(P.length)}</div>
        <h1>${esc(p.name)}</h1>
        ${p.sub ? `<div class="sub">${esc(p.sub)}</div>` : ''}
        <p class="tagline">${esc(L(p.tagline, p.taglineMM))}</p>
      </div>
      <span class="cue">${L('Scroll', 'အောက်သို့')}</span>
    </header>
    <div class="wrap">
      <dl class="meta">
        <div><dt>${L('Type', 'အမျိုးအစား')}</dt><dd>${esc(p.type)}</dd></div>
        <div><dt>${L('Year', 'နှစ်')}</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>${L('Location', 'နေရာ')}</dt><dd>${esc(p.place)}</dd></div>
        <div><dt>${L('Watch / view', 'ကြည့်ရန်')}</dt><dd>${links}</dd></div>
      </dl>
      ${p.quote ? `<blockquote class="pull reveal">“${esc(p.quote)}”</blockquote>` : ''}
      <div class="body reveal">
        <div class="stmt">${esc(isMM && p.smm ? p.smm : p.stmt)}</div>
        <aside class="aside"><h3>${L('Themes', 'အကြောင်းအရာများ')}</h3><div class="chips">${(p.themes || []).map(t => `<span>${esc(t)}</span>`).join('')}</div></aside>
      </div>
      ${videoBlock()}
      <section class="seq">${figs}${photoStatus}</section>
      <nav class="pager">
        ${prev
          ? `<a class="pg" href="${prev.slug}.html"><small>← ${L('Previous', 'ယခင်')} · ${prev.year}</small><b>${esc(prev.name)}</b></a>`
          : `<a class="pg" href="../projects.html"><small>← ${L('All projects', 'စီမံကိန်းအားလုံး')}</small><b>${L('The seven chapters', 'အခန်းခုနစ်ခန်း')}</b></a>`}
        ${next
          ? `<a class="pg r" href="${next.slug}.html"><small>${L('Next', 'နောက်')} · ${next.year} →</small><b>${esc(next.name)}</b></a>`
          : `<a class="pg r" href="../index.html#enquire"><small>${L('The end — say hello', 'နိဂုံး — ဆက်သွယ်ပါ')} →</small><b>${L('Get in touch', 'ဆက်သွယ်ပါ')}</b></a>`}
      </nav>
      <p class="allp"><a href="../projects.html">${L('All projects', 'စီမံကိန်းအားလုံး')}</a> &nbsp;·&nbsp; <a href="../index.html#gallery">${L('Gallery', 'ဓာတ်ပုံပြခန်း')}</a></p>
    </div>`;

    document.title = p.name + ' — pphn';
    heroImg = app.querySelector('.hero .ph img');
    app.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  /* slow parallax on the cover (skipped if the visitor prefers reduced motion) */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('scroll', () => {
      if (heroImg && scrollY < innerHeight) heroImg.style.transform = `translateY(${scrollY * .2}px) scale(1.08)`;
    }, { passive: true });
  }

  /* ── language + menu ── */
  document.querySelectorAll('[data-mm]').forEach(el => el.setAttribute('data-en', el.innerHTML));
  function applyLang() {
    document.documentElement.lang = isMM ? 'my' : 'en';
    document.getElementById('langBtn').textContent = isMM ? 'English' : 'မြန်မာ';
    document.querySelectorAll('[data-mm]').forEach(el => { el.innerHTML = el.getAttribute(isMM ? 'data-mm' : 'data-en'); });
    render();
  }
  window.toggleLang = () => { isMM = !isMM; localStorage.setItem('pphn_lang', isMM ? 'mm' : 'en'); applyLang(); };
  const closeMenu = () => { document.getElementById('navLinks').classList.remove('open'); document.getElementById('menuBtn').textContent = '☰'; };
  window.toggleMenu = () => { const o = document.getElementById('navLinks').classList.toggle('open'); document.getElementById('menuBtn').textContent = o ? '✕' : '☰'; };
  document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', closeMenu));

  /* ── toast ── */
  const toast = m => { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2400); };

  /* ── likes (per browser, same key style as the main gallery) ── */
  const lk = k => 'pphn_like_p_' + slug + '_' + k, hk = k => 'pphn_hearts_p_' + slug + '_' + k;
  const liked = k => localStorage.getItem(lk(k)) === '1';
  const hearts = k => +(localStorage.getItem(hk(k)) || 0);

  /* ── lightbox: arrows, keyboard, swipe ── */
  let items = [], cur = 0;
  const lb = document.getElementById('lb');
  function collect() {
    items = [...app.querySelectorAll('.fig')].filter(f => !f.querySelector('.ph').dataset.err)
      .map(f => ({ el: f, src: f.querySelector('img').getAttribute('src'), cap: f.dataset.cap, k: +f.dataset.k }));
  }
  function show() {
    const it = items[cur];
    document.getElementById('lbImg').src = it.src;
    document.getElementById('lbImg').alt = it.cap || p.name;
    document.getElementById('lbCap').textContent = it.cap || '';
    document.getElementById('lbC').textContent = (cur + 1) + ' / ' + items.length;
    syncHeart();
    [1, -1].forEach(d => { new Image().src = items[(cur + d + items.length) % items.length].src; }); // preload neighbours
  }
  function syncHeart() {
    const k = items[cur].k;
    document.getElementById('lbHeart').classList.toggle('liked', liked(k));
    document.getElementById('lbHeartN').textContent = hearts(k);
  }
  window.lbGo = d => { cur = (cur + d + items.length) % items.length; show(); };
  window.closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  window.lbLike = () => {
    const k = items[cur].k, l = liked(k), n = hearts(k);
    localStorage.setItem(lk(k), l ? '0' : '1');
    localStorage.setItem(hk(k), l ? Math.max(0, n - 1) : n + 1);
    syncHeart();
  };
  window.lbShare = async () => {
    const url = location.href.split('#')[0];
    if (navigator.share) { try { await navigator.share({ title: 'pphn — ' + p.name, text: p.name + ' — documentary photography by pphn', url }); } catch (e) {} }
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied'));
  };
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') lbGo(-1);
    if (e.key === 'ArrowRight') lbGo(1);
  });
  let sx = 0, sy = 0;
  lb.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) lbGo(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* clicks inside the page: video player + photo → lightbox */
  app.addEventListener('click', e => {
    const v = e.target.closest('.video');
    if (v && !v.querySelector('iframe')) {
      v.style.backgroundImage = 'none';
      v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.dataset.id)}?autoplay=1&rel=0" title="${esc(p.name)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      return;
    }
    const f = e.target.closest('.fig');
    if (!f || f.querySelector('.ph').dataset.err) return;
    collect();
    cur = items.findIndex(x => x.el === f);
    show();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  applyLang(); // first render
  loadProjectPhotos();
})();
