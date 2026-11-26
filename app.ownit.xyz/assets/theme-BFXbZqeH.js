import{n as e}from"./rolldown-runtime-C_s2cVnS.js";import{t}from"./react-C6QjaLV_.js";import{t as n}from"./compiler-runtime-Be6ff14i.js";function r({key:e,defaultValue:t,parse:n,serialize:r}){let i=new Set,a,o=!1,s=()=>{try{return n(localStorage.getItem(e))}catch(n){return console.error(`Error reading the stored value for "${e}":`,n),t}},c=()=>{for(let e of i)e()},l=e=>{let t=!a||!Object.is(a.value,e);a={value:e},t&&c()};return{subscribe(t){return i.add(t),o||(o=!0,addEventListener(`storage`,t=>{t.storageArea===localStorage&&(t.key===null||t.key===e)&&l(s())})),()=>{i.delete(t)}},get(){return a??={value:s()},a.value},getServerSnapshot(){return t},set(t){try{let n=r(t);n===void 0?localStorage.removeItem(e):localStorage.setItem(e,n)}catch(t){console.error(`Error persisting the stored value for "${e}":`,t)}l(t)},notify:c}}function i(){return(i=e((()=>{})))()}function a(){return window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}var o;function s(){return(s=e((()=>{o=`(prefers-color-scheme: dark)`})))()}function c(e){return e===`light`||e===`dark`||e===`system`}function l(e){return e===`system`?a():e}function u(e,t){let n=document.documentElement,r=n.getAttribute(`data-theme`);return n.classList.contains(t)&&n.style.colorScheme===t&&(e===`system`?r===null:r===e)}function d(e){let t=document.documentElement,n=l(e);u(e,n)||(t.classList.add(`theme-transitioning`),t.classList.remove(`light`,`dark`),t.classList.add(n),e===`system`?t.removeAttribute(`data-theme`):t.setAttribute(`data-theme`,e),t.style.colorScheme=n,t.offsetHeight,requestAnimationFrame(()=>{t.classList.remove(`theme-transitioning`)}))}function f(e){return w||(w=!0,window.matchMedia(o).addEventListener(`change`,()=>{x.get()===`system`&&x.notify()})),x.subscribe(e)}function p(){return l(x.get())}function m(){return`dark`}function h(){let e=(0,_.c)(2),t=(0,v.useSyncExternalStore)(f,x.get,x.getServerSnapshot),n;return e[0]===t?n=e[1]:(n={theme:t,setTheme:C},e[0]=t,e[1]=n),n}function g(){return(0,v.useSyncExternalStore)(f,p,m)}var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{_=n(),v=t(),s(),y=`ui-theme`,b=`system`,x=r({key:y,defaultValue:b,parse:e=>c(e)?e:b,serialize:e=>e===`system`?void 0:e}),S=x.get,C=x.set,w=!1,T=`(function(){
  try {
    var k = ${JSON.stringify(y)};
    var d = ${JSON.stringify(b)};
    var stored = localStorage.getItem(k);
    var mode = (stored === 'light' || stored === 'dark' || stored === 'system') ? stored : d;
    var prefersDark = window.matchMedia(${JSON.stringify(o)}).matches;
    var resolved = mode === 'system' ? (prefersDark ? 'dark' : 'light') : mode;
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolved);
    if (mode === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', mode);
    }
    root.style.colorScheme = resolved;
  } catch (e) {}
})();`})))()}export{E as a,g as c,i as d,S as i,h as l,d as n,c as o,p as r,C as s,T as t,r as u};