(function(){"use strict";try{if(/[?&]nosplash\b/.test(location.search)||sessionStorage.getItem("bb_splash")||(sessionStorage.setItem("bb_splash","1"),window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))return}catch{return}const t=1250,e=`
html.bb-splash::before, html.bb-splash body::before, html.bb-splash body::after {
  content: ""; position: fixed; z-index: 2147483000; pointer-events: none;
}
html.bb-splash::before {
  inset: 0; background: radial-gradient(90% 60% at 50% 45%, #fff9ef 0%, #fbf4e8 55%, #f3ead8 100%);
  animation: bbs-bg ${t}ms cubic-bezier(.4,0,.2,1) both;
}
html.bb-splash body::before {
  left: 50%; top: 50%; width: 104px; height: 104px; margin: -92px 0 0 -52px; z-index: 2147483001;
  background: url(../img/logo.svg) center / contain no-repeat;
  animation: bbs-pop ${t}ms both;
}
html.bb-splash body::after {
  left: 50%; top: 50%; width: 230px; height: 56px; margin: 28px 0 0 -115px; z-index: 2147483001;
  background: url(../img/logo-wordmark.svg) center / contain no-repeat;
  animation: bbs-word ${t}ms cubic-bezier(.2,.8,.2,1) both;
}
@keyframes bbs-bg { 0%, 74% { opacity: 1; } 100% { opacity: 0; } }
@keyframes bbs-pop {
  0%   { opacity: 0; transform: translateY(-40px) scale(.5) rotate(-18deg); animation-timing-function: cubic-bezier(.3,0,.5,1); }
  28%  { opacity: 1; transform: translateY(6px) scale(1.06, .94) rotate(4deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  42%  { transform: translateY(-4px) scale(.98, 1.03) rotate(-1deg); }
  54%, 72% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: scale(1.12); }
}
@keyframes bbs-word {
  0%, 18% { opacity: 0; transform: translateY(18px); }
  46%, 72% { opacity: 1; transform: none; }
  100% { opacity: 0; transform: translateY(-6px); }
}`,a=document.createElement("style");a.textContent=e,document.head.appendChild(a);const o=document.documentElement;o.classList.add("bb-splash"),setTimeout(()=>{o.classList.remove("bb-splash"),a.remove()},t+50)})(),(function(){try{var t=location.hostname,e=atob("YmVyZWtlYm94Lmt6");t!==e&&t.slice(-e.length-1)!=="."+e&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(t)&&location.replace("https://"+e+"/")}catch{}})();