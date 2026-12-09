/* ════════════════════════════════════════════════════════════
   공통 콘텐츠 위젯 (기존 메인 페이지 기능을 그대로 옮겨 여러 페이지에서 재사용)
   - 페이지에 해당 요소(id)가 있을 때만 동작합니다.
     #slider            메인 슬라이드
     #boards            소식 카드 (data-keys="goods,store,farm" 로 골라 보이기)
     #veg / #mo / #qMonth   이달의 제철
     #tabs + #panel     매장 탭 + 지도 (매장 안내 페이지)
     #storeSummary      매장 요약 카드 (메인)
   ════════════════════════════════════════════════════════════ */
(function(){
  var D = window.SITE_DATA, S = window.SITE || {root:'', href:function(p){return p}, esc:function(s){return s}};
  var ROOT = S.root, esc = S.esc, IG = D.instagram;
  var STORES = D.stores, NEWS = D.news, SEASON = D.season;

  function kst(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Seoul'}))}
  function fmt(h){return (h<10?'0':'')+h+':00'}
  function dk(d){return d===0?'sun':(d===6?'sat':'wd')}
  function status(s,n){var t=s[dk(n.getDay())],h=n.getHours()+n.getMinutes()/60;
    if(!t)return{txt:'오늘 휴무',open:false};
    if(h<t[0])return{txt:fmt(t[0])+' 문 열어요',open:false};
    if(h<t[1])return{txt:'영업 중 · '+fmt(t[1])+'까지',open:true};
    return{txt:'오늘 영업 종료',open:false}}
  function enc(s){return encodeURIComponent(s)}
  function $(id){return document.getElementById(id)}
  var now=kst(), m=now.getMonth()+1;

  /* ── 슬라이드 ── */
  (function(){
    var slider=$('slider'); if(!slider) return;
    var slides=slider.querySelectorAll('.slide'),dots=$('dots'),cur=0,timer=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    slides.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',(i+1)+'번째 배너');b.onclick=function(){go(i);restart()};dots.appendChild(b)});
    function go(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,j){s.classList.toggle('on',j===cur);s.setAttribute('aria-hidden',String(j!==cur))});
      dots.querySelectorAll('button').forEach(function(b,j){b.setAttribute('aria-current',String(j===cur))});
      slider.classList.toggle('light-ctrl',slides[cur].classList.contains('light'))}
    function restart(){clearInterval(timer);if(playing)timer=setInterval(function(){go(cur+1)},5500)}
    var pb=$('pause');
    function syncPause(){pb.textContent=playing?'❚❚':'▶';pb.setAttribute('aria-label',playing?'자동 넘김 멈춤':'자동 넘김 시작')}
    pb.onclick=function(){playing=!playing;syncPause();restart()};
    slider.addEventListener('mouseenter',function(){clearInterval(timer)});slider.addEventListener('mouseleave',restart);
    slider.addEventListener('focusin',function(){clearInterval(timer)});slider.addEventListener('focusout',restart);
    go(0);syncPause();restart();
  })();

  /* ── 소식 카드 ── */
  (function(){
    var el=$('boards'); if(!el) return;
    var BOARDS=[
      {k:'goods',title:'생활재 소식',art:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#E4F4F3"/><circle cx="230" cy="70" r="46" fill="#00AFBB" opacity=".35"/><path d="M80 170l20-80h120l20 80z" fill="#fff"/><path d="M120 90c0-26 16-40 40-40s40 14 40 40" fill="none" stroke="#007D80" stroke-width="7" stroke-linecap="round"/><circle cx="140" cy="128" r="18" fill="#EE87B4"/><circle cx="180" cy="134" r="14" fill="#F3C63F"/><path d="M160 100c0-14 9-20 20-20 0 14-9 20-20 20z" fill="#00AFBB"/></svg>'},
      {k:'store',title:'매장 소식',art:'<img src="'+ROOT+'assets/store-sangin.avif" alt="" loading="lazy">'},
      {k:'farm',title:'생산지 이야기',art:'<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="#E2EEF8"/><circle cx="250" cy="60" r="26" fill="#EE87B4"/><path d="M0 130c80-30 160-30 320 0v70H0z" fill="#7FD3CF"/><path d="M0 160c100-24 200-24 320 0v40H0z" fill="#007D80"/><g fill="none" stroke="#B7E8E4" stroke-width="4" stroke-linecap="round"><path d="M20 182c90-18 190-18 280 0"/></g><g transform="translate(110 150)"><path d="M0 0v-20" stroke="#fff" stroke-width="3"/><path d="M0-14c0-9 6-14 14-14 0 9-6 14-14 14z" fill="#fff"/></g><g transform="translate(180 148)"><path d="M0 0v-20" stroke="#fff" stroke-width="3"/><path d="M0-14c0-9 6-14 14-14 0 9-6 14-14 14z" fill="#fff"/></g></svg>'}
    ];
    var keys=(el.getAttribute('data-keys')||'goods,store,farm').split(',');
    var limit=+(el.getAttribute('data-limit')||4);
    el.innerHTML=BOARDS.filter(function(b){return keys.indexOf(b.k)>-1}).map(function(b){
      var list=(NEWS[b.k]||[]).slice(0,limit);
      var inner=list.length?'<ul>'+list.map(function(n){return '<li><a href="'+esc(n.link||IG)+'" target="_blank" rel="noopener">'+esc(n.title)+'</a><time>'+esc((n.date||'').replace(/-/g,'.').slice(5))+'</time></li>'}).join('')+'</ul>'
        :'<p class="empty">첫 소식을 준비하고 있어요. 그동안 <a href="'+IG+'" target="_blank" rel="noopener">인스타그램</a>에서 만나요.</p>';
      return '<article class="board"><div class="thumb" aria-hidden="true">'+b.art+'</div><div class="body"><h3>'+b.title+'<a href="'+IG+'" target="_blank" rel="noopener">더보기 +</a></h3>'+inner+'</div></article>';
    }).join('');
  })();

  /* ── 이달의 제철 ── */
  if($('mo')) $('mo').innerHTML=m+'<small>월</small>';
  if($('qMonth')) $('qMonth').innerHTML=m+'월에 맛있는<br>제철 먹거리';
  // 품목 이미지: design-v2 의 EcoDesignV2.produceURL(품목명). 이미지가 없거나 못 불러오면 기존 도형으로 표시
  var V2=window.EcoDesignV2;
  if($('veg')) $('veg').innerHTML=SEASON[m].map(function(v){
    var url=V2?V2.produceURL(v[0],''):'';
    var img=url?'<img class="eco-v2-produce-image" src="'+esc(url)+'" alt="'+esc(v[0])+' 참고 이미지" width="360" height="360" loading="lazy" onerror="this.parentNode.classList.remove(\'has-img\');this.remove()">':'';
    return '<li'+(url?' class="has-img"':'')+'>'+img+'<div class="dot" style="background:'+v[1]+'" aria-hidden="true"></div>'+esc(v[0])+'</li>'}).join('');

  /* ── 매장 탭 + 지도 (매장 안내 페이지) ── */
  (function(){
    var tabs=$('tabs'); if(!tabs) return;
    var key=dk(now.getDay());
    function row(k,label,t){return '<tr'+(k===key?' class="now"':'')+'><td>'+label+'</td><td'+(t?'':' class="off"')+'>'+(t?fmt(t[0])+' ~ '+fmt(t[1]):'휴무')+'</td></tr>'}
    tabs.innerHTML=STORES.map(function(s,i){var st=status(s,now);
      return '<button class="tab" type="button" role="tab" id="tab-'+s.id+'" aria-controls="panel" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'" data-i="'+i+'">'+
        '<span class="r1"><h3>'+s.name+'</h3><span class="pill'+(st.open?' open':'')+'">'+st.txt+'</span></span><p class="addr">'+s.addr+'</p><span class="tel">☎ '+s.tel+'</span>'+
        '<table class="hours"><tbody>'+row('wd','월 ~ 금',s.wd)+row('sat','토요일',s.sat)+row('sun','일요일',s.sun)+'</tbody></table></button>'}).join('');
    var btns=tabs.querySelectorAll('.tab');
    function select(i,focus){var s=STORES[i];
      btns.forEach(function(b,j){b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1});
      if(focus)btns[i].focus();
      $('panel').setAttribute('aria-labelledby','tab-'+s.id);
      $('map').src='https://maps.google.com/maps?q='+enc(s.addr)+'&hl=ko&z=16&output=embed';
      $('mapName').textContent='푸른평화생협 '+s.name;
      var ph=$('storePhoto');ph.src=ROOT+s.photo;ph.alt='푸른평화생협 '+s.name+' 매장 사진';
      var mt=$('mapTel');mt.textContent=s.tel;mt.href='tel:'+s.tel.replace(/-/g,'');
      $('naver').href='https://map.naver.com/p/search/'+enc(s.addr);
      $('kakao').href='https://map.kakao.com/link/search/'+enc(s.addr)}
    btns.forEach(function(b){b.addEventListener('click',function(){select(+b.dataset.i)})});
    tabs.addEventListener('keydown',function(e){var c=[].indexOf.call(btns,document.activeElement);if(c<0)return;
      if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();select((c+1)%btns.length,true)}
      if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();select((c-1+btns.length)%btns.length,true)}});
    // ?store=jisan 처럼 들어오면 그 매장을 먼저 보여줌 (메인 요약 카드에서 연결)
    var want=(location.search.match(/[?&]store=([a-z]+)/)||[])[1];
    var start=Math.max(0,STORES.map(function(s){return s.id}).indexOf(want));
    select(start);
  })();

  /* ── 매장 요약 카드 (메인) ── */
  (function(){
    var el=$('storeSummary'); if(!el) return;
    var base=S.href('stores/');
    el.innerHTML=STORES.map(function(s){var st=status(s,now);
      return '<a class="tab store-card" href="'+esc(base+(base.indexOf('?')>-1?'&':'?')+'store='+s.id)+'">'+
        '<span class="r1"><h3>'+s.name+'</h3><span class="pill'+(st.open?' open':'')+'">'+st.txt+'</span></span>'+
        '<p class="addr">'+s.addr+'</p><span class="tel">☎ '+s.tel+'</span></a>'}).join('');
  })();
})();
