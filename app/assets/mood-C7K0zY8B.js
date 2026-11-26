import{n as e}from"./rolldown-runtime-C_s2cVnS.js";import{t}from"./react-C6QjaLV_.js";import{t as n}from"./compiler-runtime-Be6ff14i.js";import{u as r}from"./theme-BFXbZqeH.js";function i(e){return u.includes(e)}function a(e){let t=document.documentElement,n=e===`obsidian`?void 0:e;if(t.getAttribute(`data-mood`)!==n){if(n===void 0){t.removeAttribute(`data-mood`);return}t.setAttribute(`data-mood`,n)}}function o(){let e=(0,s.c)(2),t=(0,c.useSyncExternalStore)(f.subscribe,f.get,f.getServerSnapshot),n;return e[0]===t?n=e[1]:(n={mood:t,setMood:h},e[0]=t,e[1]=n),n}var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{s=n(),c=t(),l=`ui-mood`,u=[`obsidian`,`forest`,`electric`,`slate`],d=`obsidian`,f=r({key:l,defaultValue:d,parse:e=>i(e)?e:d,serialize:e=>e===`obsidian`?void 0:e}),p=f.subscribe,m=f.get,h=f.set,g=`(function(){
  try {
    var k = ${JSON.stringify(l)};
    var valid = ${JSON.stringify(u.filter(e=>e!==d))};
    var stored = localStorage.getItem(k);
    var root = document.documentElement;
    if (stored && valid.indexOf(stored) !== -1) {
      root.setAttribute('data-mood', stored);
    } else {
      root.removeAttribute('data-mood');
    }
  } catch (e) {}
})();`})))()}export{a,i as c,o as d,l as i,h as l,d as n,m as o,g as r,_ as s,u as t,p as u};