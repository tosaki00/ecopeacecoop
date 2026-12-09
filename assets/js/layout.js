/* ════════════════════════════════════════════════════════════
   공통 레이아웃 컴포넌트
   - 상단 메뉴 줄, 헤더, GNB, 모바일 메뉴, 서브페이지 타이틀,
     현재 위치(breadcrumb), 하위 메뉴 탭, 푸터를 모든 페이지에 그립니다.
   - 내용은 site-config.js(메뉴)와 site-data.js(매장)에서 가져옵니다.
   - 각 페이지는 <body data-page="키" data-root="../"> 와 아래 자리표시만 두면 됩니다.
       <div id="site-header"></div>  <div id="page-head"></div>  <div id="site-footer"></div>
   ════════════════════════════════════════════════════════════ */
(function(){
  var C = window.SITE_CONFIG, D = window.SITE_DATA;
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var KEY  = body.getAttribute('data-page') || 'home';

  /* ── 개발 미리보기 여부: 로컬에서 열었거나 ?preview=1 로 들어온 경우 ── */
  var PREVIEW = (function(){
    var h = location.hostname, q = location.search;
    try{
      if(/[?&]preview=1/.test(q)) sessionStorage.setItem('ep-preview','1');
      if(/[?&]preview=0/.test(q)) sessionStorage.removeItem('ep-preview');
      if(sessionStorage.getItem('ep-preview')==='1') return true;
    }catch(e){ if(/[?&]preview=1/.test(q)) return true; }
    return location.protocol==='file:' || h==='localhost' || h==='127.0.0.1' || h==='';
  })();

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

  /* 사이트 내부 경로 → 현재 페이지 기준 주소 (파일로 열었을 때는 index.html을 붙임) */
  function href(path){
    var p = ROOT + (path||'');
    if(location.protocol==='file:'){
      var parts = p.split('#'), base = parts[0];
      if(base==='' || /\/$/.test(base)) base += 'index.html';
      p = base + (parts[1]!=null ? '#'+parts[1] : '');
    }
    return p;
  }

  var pageByKey = {};
  C.pages.forEach(function(p){ pageByKey[p.key]=p; });
  var current = pageByKey[KEY] || pageByKey.home;
  var visible = C.pages.filter(function(p){ return p.public || PREVIEW; });
  var navPages = visible.filter(function(p){ return p.inNav!==false; });

  /* 비공개 페이지를 운영 사이트에서 열면 메인으로 이동 */
  if(current && !current.public && !PREVIEW){ location.replace(href('')); return; }

  function subHref(page, s){
    if(/^#/.test(s.href)) return (page.key===KEY ? '' : href(page.path)) + s.href;
    return href(s.href);
  }
  function linkFor(item){
    if(item.key){ var p=pageByKey[item.key]; if(!p || !(p.public||PREVIEW)) return null;
      return {label:item.label||p.label, url:href(p.path), on:p.key===KEY}; }
    return {label:item.label, url:item.url, external:item.external, strong:item.strong};
  }

  /* ── 상단 메뉴 줄 + 헤더 + GNB + 모바일 메뉴 ── */
  function renderHeader(){
    var el = document.getElementById('site-header'); if(!el) return;
    var util = (C.utility||[]).map(linkFor).filter(Boolean).map(function(l){
      return '<li><a'+(l.strong?' class="strong"':'')+' href="'+esc(l.url)+'"'+(l.external?' target="_blank" rel="noopener"':'')+(l.on?' aria-current="page"':'')+'>'+esc(l.label)+'</a></li>';
    }).join('');
    var gnb = navPages.map(function(p){
      var on = p.key===KEY;
      var sub = (p.sub&&p.sub.length) ? '<ul class="sub">'+p.sub.map(function(s){return '<li><a href="'+esc(subHref(p,s))+'">'+esc(s.label)+'</a></li>'}).join('')+'</ul>' : '';
      return '<li'+(on?' class="on"':'')+'><a href="'+esc(href(p.path))+'"'+(on?' aria-current="page"':'')+'>'+esc(p.label)+(p.public?'':' <small class="draft-tag">비공개</small>')+'</a>'+sub+'</li>';
    }).join('');
    var mnav = navPages.map(function(p){
      var label = esc(p.label)+(p.public?'':' <small class="draft-tag">비공개</small>');
      if(!(p.sub&&p.sub.length)) return '<a class="solo" href="'+esc(href(p.path))+'">'+label+'</a>';
      return '<details'+(p.key===KEY?' open':'')+'><summary>'+label+'</summary><a href="'+esc(href(p.path))+'">'+esc(p.label)+' 전체</a>'+
        p.sub.map(function(s){return '<a href="'+esc(subHref(p,s))+'">'+esc(s.label)+'</a>'}).join('')+'</details>';
    }).join('');

    el.outerHTML =
      '<div class="util"><div class="wrap"><span class="slogan">'+esc(C.slogan)+'</span><ul>'+util+'</ul></div></div>'+
      '<header class="hdr'+(navPages.length>5?' nav-many':'')+'"><div class="wrap">'+
        '<a class="logo" href="'+esc(href(''))+'"><img src="'+ROOT+'assets/logo.png" alt="'+esc(C.siteName)+'" width="418" height="48"></a>'+
        '<nav aria-label="주 메뉴"><ul class="gnb">'+gnb+'</ul></nav>'+
        '<button class="menu-btn" type="button" id="menuBtn" aria-expanded="false" aria-controls="mnav" aria-label="메뉴 열기"><span></span></button>'+
      '</div><div class="mnav" id="mnav">'+mnav+'</div></header>';

    var mb=document.getElementById('menuBtn'), mn=document.getElementById('mnav');
    mb.onclick=function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',String(o));mb.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기')};
    mn.addEventListener('click',function(e){if(e.target.tagName==='A'){mn.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
  }

  /* ── 서브페이지 타이틀 + 현재 위치 + 하위 메뉴 탭 ── */
  function renderPageHead(){
    var el = document.getElementById('page-head'); if(!el || KEY==='home') return;
    var p = current;
    var crumbs = '<a href="'+esc(href(''))+'">홈</a><span aria-hidden="true">›</span><span aria-current="page">'+esc(p.label)+'</span>';
    var tabs = (p.sub&&p.sub.length) ? '<nav class="subnav" aria-label="'+esc(p.label)+' 하위 메뉴"><div class="wrap"><ul>'+
      p.sub.map(function(s){return '<li><a href="'+esc(subHref(p,s))+'">'+esc(s.label)+'</a></li>'}).join('')+'</ul></div></nav>' : '';
    el.outerHTML =
      '<div class="page-head"><div class="wrap">'+
        '<nav class="crumb" aria-label="현재 위치">'+crumbs+'</nav>'+
        '<h1>'+esc(p.label)+(p.public?'':' <small class="draft-tag">비공개 · 준비 중</small>')+'</h1>'+
        (p.intro?'<p>'+esc(p.intro)+'</p>':'')+
      '</div></div>'+tabs;
  }

  /* ── 푸터 ── */
  function fmt(h){return (h<10?'0':'')+h+':00'}
  function line(label,t){return label+' '+(t?fmt(t[0])+'~'+fmt(t[1]):'휴무')}
  function renderFooter(){
    var el = document.getElementById('site-footer'); if(!el) return;
    var shops = (D.stores||[]).map(function(s){
      return '<div><h4>'+esc(s.name)+'</h4>'+esc(s.addr)+'<br>☎ <a href="tel:'+s.tel.replace(/-/g,'')+'">'+esc(s.tel)+'</a><br>'+line('평일',s.wd)+' · '+line('토',s.sat)+'<br>'+line('일',s.sun)+'</div>';
    }).join('');
    var fnav = visible.filter(function(p){return p.key!=='home'}).map(function(p){return '<a href="'+esc(href(p.path))+'">'+esc(p.label)+'</a>'}).join('');
    el.outerHTML =
      '<footer class="ftr"><div class="wrap"><div class="top"><div>'+
        '<span class="flogo"><img src="'+ROOT+'assets/logo.png" alt="'+esc(C.siteName)+'" width="418" height="48"></span>'+
        '<p>'+esc(C.slogan)+'</p>'+
        '<div class="sns"><a href="'+esc(D.instagram)+'" target="_blank" rel="noopener" aria-label="인스타그램"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none"/></svg></a></div>'+
      '</div><div class="shops">'+shops+'</div></div>'+
      '<nav class="fnav" aria-label="사이트 메뉴">'+fnav+'</nav></div>'+
      '<div class="bottom wrap"><span>© '+new Date().getFullYear()+' '+esc(C.siteName)+'. All rights reserved.</span><span><a href="'+esc(D.instagram)+'" target="_blank" rel="noopener">@ecopeacecoop</a></span></div></footer>';
  }

  /* ── 미리보기 표시 (운영 사이트에서는 나오지 않음) ── */
  function renderPreviewBadge(){
    if(!PREVIEW) return;
    var hidden = C.pages.filter(function(p){return !p.public}).length;
    if(!hidden) return;
    var b=document.createElement('div'); b.className='preview-badge';
    b.textContent='개발 미리보기 · 비공개 페이지 '+hidden+'개 포함';
    body.appendChild(b);
  }

  /* 본문 안의 사이트 내부 링크(data-link)를 현재 페이지 위치 기준으로 맞춤 */
  function fixLinks(){
    [].forEach.call(document.querySelectorAll('a[data-link]'),function(a){
      var path=a.getAttribute('data-link'), key=path.split('/')[0], p=pageByKey[key];
      if(p && !p.public && !PREVIEW){ a.removeAttribute('href'); a.setAttribute('aria-disabled','true'); return; }
      a.setAttribute('href', href(path));
    });
  }

  /* 하위 메뉴 탭: 화면에 보이는 구역에 맞춰 현재 탭 표시 */
  function spySubnav(){
    var links=[].slice.call(document.querySelectorAll('.subnav a[href*="#"]'));
    if(!links.length || !('IntersectionObserver' in window)) return;
    var map={}; links.forEach(function(a){var id=a.getAttribute('href').split('#')[1]; var t=document.getElementById(id); if(t) map[id]=a;});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ links.forEach(function(l){l.classList.remove('on')}); map[e.target.id].classList.add('on'); }})},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(map).forEach(function(id){io.observe(document.getElementById(id))});
  }

  renderHeader(); renderPageHead(); renderFooter(); renderPreviewBadge(); fixLinks();
  document.addEventListener('DOMContentLoaded', spySubnav);

  window.SITE = { root:ROOT, page:KEY, preview:PREVIEW, href:href, esc:esc, pages:pageByKey };
})();
