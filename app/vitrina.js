(function(){const{esc:s,fmt:l,discount:v}=UI,o=window.L||(t=>t),i={orange:{hex:"#e39a45",name:o("Оранжевый","Қызғылт сары")},red:{hex:"#e65c3a",name:o("Красный","Қызыл")},pink:{hex:"#ee8aa2",name:o("Розовый","Қызғылт")},purple:{hex:"#8a64b0",name:o("Сиреневый","Күлгін")},blue:{hex:"#3f82b8",name:o("Синий","Көк")},green:{hex:"#4c9a52",name:o("Зелёный","Жасыл")},yellow:{hex:"#e3b236",name:o("Жёлтый","Сары")},brown:{hex:"#8a5a3c",name:o("Коричневый","Қоңыр")}},_={Пекарня:{color:"orange",decor:["bakery","all","bakery"]},Кофейня:{color:"brown",decor:["coffee","sweets","coffee"]},Кондитерская:{color:"pink",decor:["sweets","coffee","sweets"]},"Кафе / столовая":{color:"green",decor:["meals","all","meals"]},Кулинария:{color:"green",decor:["meals","bakery","meals"]}},g={color:"red",decor:["all","bakery","coffee"]},c=4,w=25,x=t=>{const n=String(t||"").length;return n>20?" vt__sign--s":n>13?" vt__sign--m":""},h=t=>(_[t.type]||g).color,u=t=>i[t.vtColor]?t.vtColor:h(t),S=`
    <svg class="vt__defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vt-front" x1="0" x2="1"><stop offset="0" stop-color="#fbdcb0"/><stop offset=".55" stop-color="#f1c48c"/><stop offset="1" stop-color="#dba567"/></linearGradient>
        <linearGradient id="vt-side" x1="0" x2="1"><stop offset="0" stop-color="#c88f50"/><stop offset="1" stop-color="#a87138"/></linearGradient>
        <linearGradient id="vt-fold" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f3c88e"/><stop offset="1" stop-color="#d29a59"/></linearGradient>
        <symbol id="vt-bag" viewBox="0 0 76 77">
          <path d="M56 18l9-4 4 56-9 6z" fill="url(#vt-side)" stroke="#7c4e20" stroke-opacity=".35" stroke-linejoin="round"/>
          <path d="M9 18h47l4 58H5z" fill="url(#vt-front)" stroke="#a06a30" stroke-opacity=".35" stroke-linejoin="round"/>
          <path d="M15 18l.6 40-8 13" fill="none" stroke="#b47a3b" stroke-width="1.6" stroke-linecap="round" opacity=".4"/>
          <path d="M7 10h51v8H7a4 4 0 0 1 0-8z" fill="url(#vt-fold)" stroke="#a06a30" stroke-opacity=".35"/>
          <path d="M58 10l9-4v8l-9 4z" fill="#b97e40"/>
          <path d="M10 12.5h40" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
          <path d="M27 33c0-6 4.2-9.4 9.8-9-.4 6-4.2 9.4-9.8 9z" fill="#4c9a52"/>
        </symbol>
      </defs>
    </svg>`;function M(t,n){const e=t.id?"button":"span";return`
      <${e}${t.id?` type="button" data-offer="${s(t.id)}"`:""} class="vt__bag${t.out?" is-out":""}" style="--i:${n}"
        aria-label="${s(t.name)}, ${l(t.price)}${t.out?`, ${o("разобрали","таусылды")}`:""}">
        <svg class="vt__bagart" viewBox="0 0 76 77" aria-hidden="true"><use href="#vt-bag"/></svg>
        ${t.out?"":t.gift?'<span class="vt__off">🎁</span>':`<span class="vt__off">−${t.off}%</span>`}
        ${!t.out&&t.left>1?`<span class="vt__left">×${t.left}</span>`:""}
        <span class="vt__price">${t.out?o("Разобрали","Таусылды"):t.gift?o("Бесплатно","Тегін"):l(t.price)}</span>
        <span class="vt__time">${s(t.from)}</span>
      </${e}>`}function L(t,n){const e=Store.available(t);return{id:t.id,name:t.title||(Store.CATEGORIES[t.category]||{}).label||"",price:Store.buyerPrice(t),off:v(t),gift:t.price===0,left:e,out:!e||n==="ended",from:t.pickupFrom,kind:n}}const O=[{id:"",name:"",price:1200,off:60,left:3,out:!1,from:"20:00",kind:"soon"},{id:"",name:"",price:1500,off:55,left:1,out:!1,from:"20:00",kind:"soon"}];function G(t,n,e={}){const z=_[t.type]||g;let r=n.map(a=>L(a,e.kindOf?e.kindOf(a):"soon"));!r.length&&e.sample&&(r=O);const $=r.filter(a=>!a.out),b=$.some(a=>a.kind==="now"),d=$.map(a=>a.from).sort()[0],E=b?o("Выдача сейчас","Қазір беріледі"):d?o(`Выдача с ${d}`,`${d} бастап`):o("Сегодня пусто","Бүгін бос"),f=r.slice(0,r.length>c?c-1:c),m=r.length-f.length,y=Store.photoUrl(t.vtPhoto)||Store.photoUrl(t.photo),k=Store.photoUrl(t.photo),p=String(t.vtSlogan||"").trim();return`
      <div class="vt${b?" is-now":""}${e.still?" vt--still":""}" style="--aw:${i[u(t)].hex}">
        ${S}
        <div class="vt__sky vt__layer" style="--d:-5"></div>
        <div class="vt__ground"></div>
        <div class="vt__street">
          <div class="vt__layer" style="--d:5">
            <div class="vt__shop">
              <span class="vt__side"></span>
              <div class="vt__sign${x(t.name)}"><span class="vt__logo">${k?`<img src="${s(k)}" alt="">`:s(t.emoji||"🛍️")}</span><b>${s(t.name)}</b></div>
              <div class="vt__awning"></div>
              <div class="vt__window${p?" has-slogan":""}">
                ${y?`<img class="vt__photo" src="${s(y)}" alt="">`:`<span class="vt__decor">${z.decor.map(a=>`<img src="img/cats/${a}.svg?v=4" alt="">`).join("")}</span>`}
                ${p?`<span class="vt__glass">${s(p)}</span>`:""}
              </div>
              <div class="vt__door"><span class="vt__open">${E}</span></div>
            </div>
          </div>
          <div class="vt__layer" style="--d:12">
            <div class="vt__shelf">
              <div class="vt__bags">
                ${f.map(M).join("")}
                ${m>0?`<button type="button" class="vt__more" data-vt-list style="--i:${f.length}">+${m}</button>`:""}
                ${r.length?"":`<span class="vt__empty">${o("Сейчас пакетов нет — загляни позже","Қазір пакет жоқ — кейінірек кіріп көр")}</span>`}
              </div>
              <div class="vt__board"></div>
            </div>
          </div>
        </div>
      </div>`}window.Vitrina={COLORS:i,SLOGAN_MAX:w,typeColor:h,colorKey:u,sceneHTML:G}})(),(function(){try{var s=location.hostname,l=atob("YmVyZWtlYm94Lmt6");s!==l&&s.slice(-l.length-1)!=="."+l&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(s)&&location.replace("https://"+l+"/")}catch{}})();