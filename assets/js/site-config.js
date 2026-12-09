/* ════════════════════════════════════════════════════════════
   메뉴·페이지 설정 (사이트 구조의 단일 기준)
   - 여기 순서대로 상단 메뉴(GNB)·모바일 메뉴·푸터 메뉴가 만들어집니다.
   - 메뉴 추가: 항목을 하나 추가하고, 같은 이름의 폴더에 index.html을 만듭니다
     (_template.html을 폴더/index.html로 복사해서 data-page 값과 제목만 바꾸면 됩니다).
   - 메뉴 삭제/순서 변경/이름 변경: 이 배열만 고치면 모든 페이지에 반영됩니다.
   - public:false  → 운영 사이트 메뉴에 나오지 않고, 주소로 들어와도 메인으로 이동합니다.
                     (개발 미리보기: localhost·파일로 열기·주소 끝 ?preview=1 에서만 보임)
   - sub: 하위 메뉴(드롭다운·서브페이지 탭). href는 페이지 안의 위치(#id) 또는 다른 페이지 경로.
   - 나중에 관리자 기능을 붙이면 이 배열을 DB/JSON에서 읽어오도록 바꾸면 됩니다.
   ════════════════════════════════════════════════════════════ */
window.SITE_CONFIG = {

  siteName: '푸른평화 소비자생활협동조합',
  slogan: '자연과 상생, 이웃과 협동 · ECOPEACE COOP',

  // 상단 작은 메뉴 줄 (key는 pages의 key, 또는 url 직접 지정)
  utility: [
    {key:'about'},
    {key:'stores'},
    {label:'인스타그램', url:'https://www.instagram.com/ecopeacecoop/', external:true, strong:true}
  ],

  pages: [
    { key:'home', label:'메인', path:'', public:true, inNav:false },

    { key:'about', label:'생협 소개', path:'about/', public:true,
      intro:'땅과 사람, 이웃을 잇는 대구의 지역 생활협동조합입니다.',
      sub:[ {label:'푸른평화생협은', href:'#intro'},
            {label:'걸어온 길', href:'#history'},
            {label:'우리가 하는 일', href:'#values'} ] },

    { key:'goods', label:'생활재 안내', path:'goods/', public:true,
      intro:'제철 먹거리와 새로 들어온 생활재 소식을 전해 드려요.',
      sub:[ {label:'이달의 제철', href:'#season'},
            {label:'생활재 소식', href:'#news'} ] },

    { key:'producers', label:'생산자 이야기', path:'producers/', public:false,
      intro:'믿을 수 있는 먹거리를 기르는 생산자를 소개합니다.',
      sub:[ {label:'생산지 이야기', href:'#story'} ] },

    { key:'stores', label:'매장 안내', path:'stores/', public:true,
      intro:'가까운 매장을 선택하면 위치와 영업시간을 볼 수 있어요.',
      sub:[ {label:'매장 위치', href:'#map'},
            {label:'영업시간', href:'#hours'} ] },

    { key:'members', label:'조합원 안내', path:'members/', public:false,
      intro:'조합원 가입과 이용 방법을 안내합니다.',
      sub:[ {label:'조합원 가입', href:'#join'},
            {label:'이용 안내', href:'#guide'} ] },

    { key:'order', label:'예약 주문', path:'order/', public:false,
      intro:'특별 예약 주문 일정과 신청 방법을 안내합니다.',
      sub:[ {label:'진행 중인 예약', href:'#current'} ] },

    { key:'community', label:'소통 공간', path:'community/', public:false,
      intro:'공지사항과 매장 소식을 전합니다.',
      sub:[ {label:'공지사항', href:'#notice'},
            {label:'매장 소식', href:'#store-news'} ] }
  ]
};
