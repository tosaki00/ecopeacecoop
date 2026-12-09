# 푸른평화생협 홈페이지 — 개발 안내

## 로컬에서 보기
- 폴더에서 `python -m http.server 8000` 실행 → 브라우저에서 http://localhost:8000
- 또는 `index.html`을 더블클릭해서 열어도 됩니다.
- 로컬에서 열면 **개발 미리보기**로 동작해서 비공개 페이지까지 메뉴에 보입니다 (왼쪽 아래 표시).
- 운영 주소에서 미리보기를 켜려면 주소 끝에 `?preview=1`, 끄려면 `?preview=0`.

## 구조
| 파일 | 역할 |
|---|---|
| `assets/js/site-config.js` | 메뉴·페이지 목록(순서, 이름, 공개 여부, 하위 메뉴, 소개 문구) |
| `assets/js/site-data.js` | 매장 정보, 소식 목록, 월별 제철 |
| `assets/js/layout.js` | 공통 헤더·GNB·모바일 메뉴·서브 타이틀·현재 위치·하위 탭·푸터 |
| `assets/js/widgets.js` | 슬라이드, 소식 카드, 이달의 제철, 매장 탭·지도, 매장 요약 |
| `assets/css/common.css` | 전체 스타일 (기존 디자인 그대로 + 공통 컴포넌트) |
| `*/index.html` | 페이지별 본문과 SEO 정보(title, description, canonical) |
| `_template.html` | 새 페이지 만들 때 복사하는 틀 (운영 사이트에는 게시되지 않음) |

## 자주 하는 작업
- **메뉴 이름·순서 변경 / 삭제**: `site-config.js`의 `pages` 배열만 수정
- **새 페이지 추가**: `_template.html` → `새폴더/index.html` 복사, `data-page`·제목·설명 수정 → `site-config.js`에 같은 key 추가
- **페이지 공개**: `site-config.js`에서 `public:true` + 해당 페이지의 `robots noindex` 줄 삭제
- **매장 정보·소식 수정**: `site-data.js`
- **페이지 내용 채우기**: 해당 `폴더/index.html`의 `<main class="content">` 안만 수정

## 디자인 시스템 v1 (공통 헤더·푸터·토큰)
- `assets/css/common.css` 맨 끝 "디자인 시스템 v1" 블록에 색상·폭·헤더 높이·모서리 값이 모여 있어요. 기존 규칙은 그대로 두고 이 블록에서 덮어써요.
- 색: 청록 #007D80, 분홍 #EE87B4(공식 CI 유지) / 진한 청록 #005456, 보조 분홍 #D76898, 아이보리 #F7F5EF, 민트 #EAF4F1, 블러시 #F9EDF2
- 아이콘: `assets/icons/` SVG 12종 (현재 헤더 메뉴 버튼, 푸터 인스타그램에 사용)
- 글꼴: Pretendard (jsDelivr, 모든 페이지 head에 연결)

## 메인 디자인 v2
- 이미지와 연결 도구: `assets/design-v2/` (integration.css·integration.js, 메인 배너, 바로가기, 제철 48종, 조합 소개 이미지)
- 연결 규칙: `assets/css/common.css` 맨 끝 "메인 디자인 v2 연결" 블록
- 제철 이미지는 `site-data.js` 의 품목명으로 찾아요(`EcoDesignV2.produceURL`). 새 품목을 넣으면 `assets/design-v2/seasonal-produce/품목명.webp` 와 integration.js 의 품목 목록에 추가하세요. 이미지가 없으면 기존 색 도형으로 보여요.
- 사진은 모두 AI 참고 이미지라 실제 판매 상품·생산지 사진으로 설명하지 않아요.
