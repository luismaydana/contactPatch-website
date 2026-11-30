/* contactPatch: shared motion + a11y engine. Compositor-friendly, reduced-motion aware. */
(function(){
  "use strict";
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- scroll reveal (opacity + translateY only) ---- */
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function(el){ el.classList.add('in'); });
  } else {
    var ro = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function(el){ ro.observe(el); });
  }

  /* ---- mobile nav toggle ---- */
  var nav = document.querySelector('.nav'), tog = document.querySelector('.navtoggle');
  if (nav && tog){
    tog.addEventListener('click', function(){
      var open = nav.classList.toggle('open'); tog.setAttribute('aria-expanded', open); });
    [].forEach.call(nav.querySelectorAll('.links a'), function(a){
      a.addEventListener('click', function(){ nav.classList.remove('open'); tog.setAttribute('aria-expanded','false'); }); });
  }

  /* ---- nav: build the Track-record dropdown from window.CP (stays future-proof) ---- */
  (function(){
    var host = document.querySelector('[data-record-panel]');
    if (!host || !window.CP || !window.CP.calls) return;
    var base = document.getElementById('track-record') ? '' : 'index.html'; // '' when on the hub
    var MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    function qd(c){ if(!c.sessionDateLocal) return '';
      var d=new Date(c.sessionDateLocal+'T12:00:00Z');
      return ' · Q '+WD[d.getUTCDay()]+' '+d.getUTCDate()+' '+MO[d.getUTCMonth()]; }
    function rowFor(c){
      var cls, txt;
      if (c.state==='scored'){ var V=(CP.verdicts||{})[c.verdict]||{cls:'miss',short:'Miss'};
        cls=V.cls; txt=V.short+' '+(c.err||''); }
      else if (c.state==='locked'){ cls='pending'; txt='Sealed'; }
      else if (c.state==='abstention'){ cls='abst'; txt='Protocol'; }
      else { cls='abst'; txt='Not run yet'; }
      var href = c.link || '#track-record';
      if (href.charAt(0)==='#') href = base + href;
      var when = (c.state==='upcoming') ? qd(c) : '';
      return '<a class="pi" href="'+href+'"><span class="rr"><b>'+c.label+
        '</b><i class="chip '+cls+'">'+txt+'</i></span><span>R'+(c.round<10?'0':'')+c.round+
        ' · '+c.venue+when+'</span></a>';
    }
    var done = CP.calls.filter(function(c){ return c.state!=='upcoming'; })
      .sort(function(a,b){ return (b.season-a.season)||(b.round-a.round); });
    var up = CP.calls.filter(function(c){ return c.state==='upcoming'; })
      .sort(function(a,b){ return (a.season-b.season)||(a.round-b.round); });
    var rows = done.map(rowFor).join('');
    if (up.length) rows += rowFor(up[0]);   // the next race only; the rest live on the record
    rows += '<a class="pi allrec" href="'+base+'#track-record"><b>The full record →</b></a>';
    host.innerHTML = '<div class="ph">Every call · hit or miss</div>' + rows;
  })();

  /* ---- the floating "watch" link steps aside once the reader is into the content ---- */
  var wv = document.querySelector('.watchvid');
  if (wv){
    var wvSet = function(){ wv.classList.toggle('away', window.scrollY > 160); };
    window.addEventListener('scroll', wvSet, { passive: true });
    wvSet();
  }

  /* ---- nav panels: Escape closes the open dropdown (blur releases :focus-within) ---- */
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){
      var a = document.activeElement;
      if (a && a.closest && a.closest('.nav .navitem')) a.blur();
    }
  });

  /* ---- section reveal (auto) ---- */
  var secs = [].slice.call(document.querySelectorAll('section:not(.hero)'));
  if (reduce || !('IntersectionObserver' in window)){
    secs.forEach(function(s){ s.classList.add('in'); });
  } else {
    var sr = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); sr.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    secs.forEach(function(s){ sr.observe(s); });
    // safety net: reveal anything already in / near the viewport at load (never leave blank)
    function revealInView(){ secs.forEach(function(s){
      if (s.getBoundingClientRect().top < window.innerHeight*1.05){ s.classList.add('in'); sr.unobserve(s); } }); }
    requestAnimationFrame(revealInView);
    window.addEventListener('load', revealInView);
  }

  /* ---- count-up (once, on first view) ---- */
  function easeOut(t){ return 1 - Math.pow(1 - t, 3); }

  function animateNumber(el, to, dur, fmt){
    if (reduce){ el.textContent = fmt(to); return; }
    var t0 = null;
    function step(ts){
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = fmt(to * easeOut(p));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function onFirstView(el, cb){
    if (reduce || !('IntersectionObserver' in window)){ cb(); return; }
    var o = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ cb(); o.unobserve(e.target); } });
    }, { threshold: 0.6 });
    o.observe(el);
  }

  /* lap-time counter: mm:ss.mmm, reads like a stopwatch settling on the pole */
  [].forEach.call(document.querySelectorAll('[data-laptime]'), function(el){
    var secs = parseFloat(el.getAttribute('data-laptime'));
    if (isNaN(secs)) return;
    var fmt = function(s){ var m = Math.floor(s/60), r = s - m*60;
      if (r.toFixed(3) === '60.000'){ m += 1; r = 0; }   // rounding carried into the next minute
      return m + ':' + r.toFixed(3).padStart(6,'0'); };
    onFirstView(el, function(){ animateNumber(el, secs, 1100, fmt); });
  });

  /* plain numeric counters: data-count="36.6" data-suffix="%" */
  [].forEach.call(document.querySelectorAll('[data-count]'), function(el){
    var to = parseFloat(el.getAttribute('data-count'));
    var dec = (el.getAttribute('data-count').split('.')[1]||'').length;
    var pre = el.getAttribute('data-prefix')||'', suf = el.getAttribute('data-suffix')||'';
    var fmt = function(v){ return pre + v.toFixed(dec) + suf; };
    onFirstView(el, function(){ animateNumber(el, to, 900, fmt); });
  });

  /* ---- scrollspy: highlight the nav link for the section in view ---- */
  var navLinks = [].slice.call(document.querySelectorAll('.nav .links a[href^="#"], .nav .links a[href*="#"]'));
  var byHash = {};
  navLinks.forEach(function(a){ var h = a.getAttribute('href').split('#')[1]; if (h) byHash[h] = a; });
  var sections = Object.keys(byHash).map(function(id){ return document.getElementById(id); }).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window){
    var so = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){
          navLinks.forEach(function(a){ a.classList.remove('active'); });
          var a = byHash[e.target.id]; if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function(s){ so.observe(s); });
  }
})();
