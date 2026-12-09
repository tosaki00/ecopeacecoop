/* Local, dependency-free helpers. Call from existing renderers; no DOM auto-replacement. */
(function(g){
const cs=typeof document!=='undefined'&&document.currentScript;const base=cs&&cs.src?cs.src.replace(/[^/]*$/,''):'/assets/design-v2/';
const names=new Set(["시금치", "무", "배추", "귤", "우엉", "연근", "냉이", "달래", "한라봉", "쑥", "봄동", "딸기", "미나리", "두릅", "취나물", "양배추", "양파", "마늘종", "완두콩", "참외", "상추", "아스파라거스", "감자", "매실", "오이", "애호박", "블루베리", "마늘", "옥수수", "복숭아", "토마토", "가지", "수박", "풋고추", "포도", "고추", "깻잎", "사과", "배", "고구마", "밤", "대추", "표고버섯", "단감", "땅콩", "생강", "쪽파", "유자"]);
const api={
produceURL(name, fallback=''){const n=String(name).normalize('NFC');return names.has(n)?base+'seasonal-produce/'+encodeURIComponent(n)+'.webp':fallback;},
hero(key){if(!['01-brand','02-strawberry','03-citrus'].includes(key))return null;return {pc:base+'hero/hero-pc/'+key+'.webp',mobile:base+'hero/hero-mobile/'+key+'.webp'};},
quick(key){return ['season','instagram','store-concept'].includes(key)?base+'quick-banners/'+key+'.webp':null;},
about:base+'brand-images/about.webp',names:Object.freeze([...names])};
g.EcoDesignV2=Object.freeze(api);if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
