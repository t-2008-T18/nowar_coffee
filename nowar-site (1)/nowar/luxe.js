/* ===== NOWAR — LUXE JS ===== */
(function(){
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* intro curtain — once per browser session, home page only */
  const isHome = /(^|\/)(index\.html)?$/.test(location.pathname);
  if (isHome && !sessionStorage.getItem('nowar_intro')) {
    sessionStorage.setItem('nowar_intro','1');
    const d = document.createElement('div'); d.id = 'intro';
    d.innerHTML = '<img src="logo_n.jpg" alt=""><div class="intro-line"></div><div class="intro-text">NOWAR COFFEE</div>';
    document.documentElement.appendChild(d);
    const hide = () => { d.classList.add('out'); setTimeout(()=>d.remove(), 1000); };
    window.addEventListener('load', () => setTimeout(hide, 1500));
    setTimeout(hide, 3500);
  }

  document.addEventListener('DOMContentLoaded', () => {

    /* secret staff entrance: tap the © line 5 times quickly */
    const copy = document.querySelector('.footer-copy');
    if (copy) {
      let n = 0, t;
      copy.addEventListener('click', () => {
        n++; clearTimeout(t); t = setTimeout(() => n = 0, 2000);
        if (n >= 5) { n = 0; location.href = 'login.html'; }
      });
    }


    /* open / closed (08:00 → 24:00, Amman time) */
    const h = parseInt(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'Asia/Amman'}).format(new Date()),10)%24;
    const isOpen = h >= 8;
    /* حالة مفتوح/مغلق — بيل صغيرة أنيقة داخل الناف بار (كل الصفحات) */
    const na = document.querySelector('.nav-actions');
    if (na) {
      const st = document.createElement('div'); st.className = 'nav-status' + (isOpen ? '' : ' closed');
      st.title = isOpen ? 'نستقبل طلباتكم حتى 12 منتصف الليل' : 'نفتح الساعة 8 صباحاً';
      st.innerHTML = '<i></i><span>' + (isOpen ? 'مفتوح' : 'مغلق') + '</span><small>' + (isOpen ? 'حتى 12 م' : 'نفتح 8 ص') + '</small>';
      na.insertBefore(st, na.firstChild);
    }

    /* branches section (home) */
    const bh = document.getElementById('branchesHome');
    if (bh && typeof BRANCHES !== 'undefined') {
      bh.innerHTML = BRANCHES.map((b,i) => `
        <div class="bh-card reveal reveal-delay-${i+1}">
          <img src="${b.img}" alt="${b.name}" loading="lazy">
          <div class="bh-in">
            <span class="bh-tag">${b.name}</span>
            <div class="bh-name">نوار كافيه — الرمثا</div>
            <div class="bh-addr">📍 ${b.addr}</div>
            <div class="bh-hours">🕐 يومياً ٨:٠٠ ص — ١٢:٠٠ م · ${isOpen ? 'مفتوح الآن' : 'مغلق حالياً'}</div>
            <div class="bh-actions">
              <a class="wa" href="https://wa.me/${b.intl}" target="_blank" rel="noopener">💬 واتساب</a>
              <a href="tel:${b.phone}">📞 اتصال</a>
              <a href="${b.map}" target="_blank" rel="noopener">🗺️ الموقع</a>
            </div>
          </div>
        </div>`).join('');
      if (typeof initReveal === 'function') initReveal();
    }

    /* back to top */
    const tt = document.createElement('button'); tt.className = 'to-top'; tt.setAttribute('aria-label','للأعلى'); tt.textContent = '↑';
    tt.onclick = () => scrollTo({top:0,behavior:'smooth'});
    document.body.appendChild(tt);
    addEventListener('scroll', () => tt.classList.toggle('show', scrollY > 700), {passive:true});

    /* floating WhatsApp */
    if (typeof BRANCHES !== 'undefined') {
      const w = document.createElement('a');
      w.className = 'wa-float'; w.href = 'https://wa.me/' + BRANCHES[0].intl;
      w.target = '_blank'; w.rel = 'noopener'; w.setAttribute('aria-label','واتساب'); w.textContent = '💬';
      document.body.appendChild(w);
    }

    /* spotlight + 3D tilt on cards (delegated so dynamic cards work too) */
    const sel = '.menu-item,.menu-preview-card,.sig-card,.stat-box,.testimonial-card,.c-card';
    if (fine) {
      document.addEventListener('mousemove', e => {
        const c = e.target.closest && e.target.closest(sel);
        if (!c) return;
        if (!c.querySelector(':scope > .spot')) { const s = document.createElement('span'); s.className = 'spot'; c.appendChild(s); }
        const r = c.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
        if (c.matches('.menu-item,.menu-preview-card,.sig-card')) {
          const rx = ((y / r.height) - .5) * -7, ry = ((x / r.width) - .5) * 7;
          c.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
        }
      });
      document.addEventListener('mouseout', e => {
        const c = e.target.closest && e.target.closest('.menu-item,.menu-preview-card,.sig-card');
        if (c && !c.contains(e.relatedTarget)) c.style.transform = '';
      });

      /* cursor glow + dot */
      const g = document.createElement('div'); g.id = 'cursorGlow';
      const dot = document.createElement('div'); dot.id = 'cursorDot';
      document.body.append(g, dot);
      let tx = 0, ty = 0, gx = 0, gy = 0;
      document.addEventListener('mousemove', e => {
        tx = e.clientX; ty = e.clientY; g.style.opacity = 1; dot.style.opacity = 1;
        dot.style.left = tx + 'px'; dot.style.top = ty + 'px';
        dot.classList.toggle('big', !!e.target.closest('a,button,.size-opt,.branch-tab-card,.g-item'));
      });
      (function loop(){ gx += (tx - gx) * .12; gy += (ty - gy) * .12; g.style.left = gx + 'px'; g.style.top = gy + 'px'; requestAnimationFrame(loop); })();

      /* magnetic buttons */
      document.querySelectorAll('.hero-btns .btn,.btn-gold').forEach(b => {
        b.addEventListener('mousemove', e => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .18}px,${(e.clientY - r.top - r.height/2) * .25}px)`;
        });
        b.addEventListener('mouseleave', () => b.style.transform = '');
      });

      /* hero cup parallax */
      const cup = document.querySelector('.hero-cup');
      if (cup) document.addEventListener('mousemove', e => {
        const x = (e.clientX / innerWidth - .5) * 18, y = (e.clientY / innerHeight - .5) * 12;
        cup.style.marginLeft = x + 'px'; cup.style.marginTop = y + 'px';
      });
    }
  });
})();
