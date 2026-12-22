// ===== APP: ürün, sepet, ödeme, hesap, arama, kombin, iletişim =====
const app=$("#app"),av=$("#av");
const store={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const TL=n=>n.toLocaleString("tr-TR")+" TL";
const PR=P.map(p=>({id:p[2],name:p[0],price:+p[1].replace(".",""),cat:p[3]}));
const byId=id=>PR.find(p=>p.id==id);
const DRAFT=true;                       // ölçüler gerçek olunca false yap
const DESC={};                          // id -> ürün açıklaması (sonradan doldurulacak)
const CUT={},MODELS={f:"",m:""};        // KOMBİN: ürün şeffaf png'leri (id->url/data) ve model fotoğrafları
const PAYTR_LOGO="";                    // resmi PayTR logosu gelince buraya (data/url)
const desc=p=>DESC[p.id]||`${p.name}. melongene co. imzalı oversize kesim parça.`;
const pimg=p=>{const a=POOL[lc(p.cat)];return IMG[a[PR.indexOf(p)%a.length]]};
const img=p=>CUT[p.id]||pimg(p);
const TOPC=c=>["Sweatshirt","Ceket","Tişört","Crop"].includes(c);
const TAB=p=>{const s=p.cat=="Şort";return TOPC(p.cat)?{h:["beden","göğüs","boy","kol"],r:[["S",108,66,60],["M",112,68,61],["L",116,70,62],["XL",120,72,63]]}:{h:["beden","bel","kalça","boy"],r:[["S",66,100,s?50:102],["M",70,104,s?51:104],["L",74,108,s?52:106],["XL",78,112,s?53:108]]}};
const SZ=["S","M","L","XL"],PAS=["#d8c8ff","#ffcfe2","#ffe58a","#c7f0dc"];
let CART=store.get("mc_cart",[]),USER=store.get("mc_user",null),FAV=store.get("mc_fav",[]),selSz=null,stack=[];
const cnt=()=>CART.reduce((a,i)=>a+i.q,0),total=()=>CART.reduce((a,i)=>a+byId(i.id).price*i.q,0);
function upd(){store.set("mc_cart",CART);$$(".cn").forEach(n=>n.textContent=cnt()||"")}
function add(id,sz){const f=CART.find(i=>i.id==id&&i.s==sz);f?f.q++:CART.push({id,s:sz,q:1});upd()}
upd();
const cards=l=>l.map(p=>`<a class="cd" href="#" data-p="${p.id}"><img src="${img(p)}" alt="${p.name}"><span class="pn">${p.name}</span><em>${TL(p.price)}</em></a>`).join("");
const PAYTR=`<div class="pt"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><span>güvenli ödeme</span>${PAYTR_LOGO?`<img src="${PAYTR_LOGO}" alt="PayTR">`:"<b>PayTR</b>"}</div>`;
const GUIDE=`<h2 class="pn">bedenimi nasıl seçmeliyim?</h2><ol class="gd"><li>Mezura ile göğüs (kolların altından, en geniş yerden), bel (göbek hizasından) ve kalça ölçünü al.</li><li>Ürün sayfasındaki tablo ürünün kendi ölçüsüdür, vücut ölçün değil. Kendi ölçünle tabloyu karşılaştır.</li><li>melongene co. parçaları çoğunlukla oversize kesimdir. Rahat, bol bir duruş için kendi bedenini, daha oturaklı bir görünüm için bir beden küçüğünü seç.</li><li>İki beden arasında kalırsan büyük bedeni seç.</li></ol><div class="fm"><label>göğüs (cm)<input class="in" id="cg1" type="number" inputmode="numeric"></label><label>bel (cm)<input class="in" id="cg2" type="number" inputmode="numeric"></label><button class="btn" data-act="calc">bedenimi öner</button><p class="msg" id="cr"></p></div>${DRAFT?'<p class="msg">ölçü aralıkları taslaktır.</p>':""}`;
function modal(h){const m=document.createElement("div");m.className="md";m.innerHTML=`<div class="mb"><button class="x" data-act="mx">✕</button>${h}</div>`;
  m.onclick=e=>{const a=e.target.dataset.act;if(e.target==m||e.target.closest("[data-act=mx]"))m.remove();else if(a=="calc"){const c=+$("#cg1").value,w=+$("#cg2").value,pk=(v,a2)=>v?(a2.find(([x])=>v<=x)||[0,"XL"])[1]:"-";$("#cr").textContent=`üst parçalar: ${pk(c,[[92,"S"],[100,"M"],[108,"L"],[999,"XL"]])} · alt parçalar: ${pk(w,[[70,"S"],[78,"M"],[86,"L"],[999,"XL"]])}`}};document.body.append(m)}
// kombin
const SLOT=p=>p.cat=="Ceket"?"dis":TOPC(p.cat)?"ust":"alt";
const DEF={alt:{x:50,y:44,w:46},ust:{x:50,y:19,w:56},dis:{x:50,y:17,w:72}},ZI={alt:1,ust:2,dis:3};
const GAR={ust:c=>`<svg viewBox="0 0 200 170"><path fill="${c}" stroke="#0b0b0b" stroke-width="3" d="M60 10 10 45l18 35 27-18v98h90V62l27 18 18-35-50-35q-40 20-80 0z"/></svg>`,
alt:c=>`<svg viewBox="0 0 120 220"><path fill="${c}" stroke="#0b0b0b" stroke-width="3" d="M10 2h100l8 213H70L60 70 50 215H2z"/></svg>`,
dis:c=>`<svg viewBox="0 0 240 190"><path fill="${c}" stroke="#0b0b0b" stroke-width="3" d="M70 8 8 50l16 78 28-18v76h136v-76l28 18 16-78-62-42q-50 32-100 0z"/><path d="M120 40v146" stroke="#0b0b0b" stroke-width="3"/></svg>`};
const MSVG={f:'<svg class="km" viewBox="0 0 200 340"><g fill="none" stroke="currentColor" stroke-width="2.5" opacity=".55"><circle cx="100" cy="30" r="20"/><path d="M92 50v16M108 50v16M78 70q22-8 44 0l8 60-8 20 6 65-6 115h-16l-6-100-6 100H78l-6-115 6-65-8-20z"/></g></svg>',
m:'<svg class="km" viewBox="0 0 200 340"><g fill="none" stroke="currentColor" stroke-width="2.5" opacity=".55"><circle cx="100" cy="30" r="20"/><path d="M92 50v16M108 50v16M66 70q34-10 68 0l6 70-10 10-2 65-4 115h-18l-6-100-6 100H76l-4-115-2-65-10-10z"/></g></svg>'};
const KB={g:"f",L:{},sel:null,t:"tümü"};
function kbAdd(id){const p=byId(id),s=SLOT(p);KB.L[s]={id,...DEF[s],z:"M"};KB.sel=s}
function kbDraw(){const st=$("#kst");if(!st)return;
  st.innerHTML=(MODELS[KB.g]?`<img class="km" src="${MODELS[KB.g]}" alt="">`:MSVG[KB.g]+"<small>model fotoğrafı eklenecek</small>")+Object.entries(KB.L).map(([s,l])=>`<div class="kl${KB.sel==s?" on":""}" data-s="${s}" style="left:${l.x}%;top:${l.y}%;width:${l.w}%;z-index:${ZI[s]}">${CUT[l.id]?`<img src="${CUT[l.id]}" alt="" draggable="false">`:GAR[s](PAS[l.id%4])}</div>`).join("");
  const es=Object.entries(KB.L),sum=es.reduce((a,[,l])=>a+byId(l.id).price,0);
  $("#ks").innerHTML=es.map(([s,l])=>`<div class="ksr"><span class="pn">${byId(l.id).name}</span><select data-s="${s}">${SZ.map(z=>`<option${z==l.z?" selected":""}>${z}</option>`).join("")}</select></div>`).join("")+(es.length?`<button class="btn" data-act="kcart">kombini sepete ekle (${TL(sum)})</button>`:"<p class='msg'>listeden parça seçerek kombinini oluştur. parçayı sürükleyip konumlandır.</p>");
  $$("#kt button").forEach(b=>b.classList.toggle("on",b.dataset.t==KB.t));
  $("#kp").innerHTML=PR.filter(p=>KB.t=="tümü"||SLOT(p)==KB.t).map(p=>`<button class="kpi${KB.L[SLOT(p)]&&KB.L[SLOT(p)].id==p.id?" on":""}" data-act="kadd" data-id="${p.id}"><img src="${img(p)}" alt=""><span>${p.name}</span></button>`).join("")}
let drag=null;
av.addEventListener("pointerdown",e=>{const l=e.target.closest(".kl");if(!l)return;const s=l.dataset.s,r=$("#kst").getBoundingClientRect(),L=KB.L[s];KB.sel=s;
  drag={s,r,ox:e.clientX-(r.left+L.x/100*r.width),oy:e.clientY-(r.top+L.y/100*r.height)};$$(".kl").forEach(n=>n.classList.toggle("on",n==l));e.preventDefault()});
addEventListener("pointermove",e=>{if(!drag)return;const L=KB.L[drag.s];L.x=clamp((e.clientX-drag.ox-drag.r.left)/drag.r.width*100,0,100);L.y=clamp((e.clientY-drag.oy-drag.r.top)/drag.r.height*100,-10,95);
  const n=$(`.kl[data-s="${drag.s}"]`);if(n){n.style.left=L.x+"%";n.style.top=L.y+"%"}});
addEventListener("pointerup",()=>{drag=null});
// views
const V={
search:()=>`<div class="ttl">${SV.ara}</div><div class="pad"><input id="q" class="in" placeholder="ürün ara…" autocomplete="off"></div><div class="cg" id="sr"></div>`,
product:id=>{const p=byId(id),t=TAB(p);return `<div class="pp"><div class="pimg" style="--c:${PAS[id%4]}"><img src="${img(p)}" alt="${p.name}"></div><div class="pinfo"><p class="cat">${p.cat}</p><h1 class="pn">${p.name}</h1><p class="price">${TL(p.price)}</p><p class="pd">${desc(p)}</p>
<h3>beden</h3><div class="szs" id="szs">${SZ.map(s=>`<button data-act="sz" data-s="${s}">${s}</button>`).join("")}</div><button class="lnk" data-act="guide">bedenimi nasıl seçmeliyim?</button>
<h3>ölçüler (cm) ${DRAFT?"<small>taslak</small>":""}</h3><table class="tb"><tr>${t.h.map(h=>`<th>${h}</th>`).join("")}</tr>${t.r.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>
<p id="msg" class="msg"></p><div class="acts"><button class="btn" data-act="addc" data-id="${id}">sepete ekle</button><button class="btn o" data-act="fav" data-id="${id}">${FAV.includes(id)?"♥ favoride":"♡ favorile"}</button><button class="btn o" data-act="komb" data-id="${id}">kombine ekle</button></div>
<a class="lnk" href="${S+id}" target="_blank" rel="noopener">şimdilik shopier'den satın al →</a></div></div>`},
cart:()=>`<div class="ttl">${SV.sepetim}</div><div class="pad">${CART.length?CART.map((i,k)=>{const p=byId(i.id);return `<div class="ci"><img src="${img(p)}" alt=""><div><b class="pn">${p.name}</b><br>beden ${i.s} · ${TL(p.price)}</div><div class="qty"><button data-act="q" data-k="${k}" data-d="-1">−</button>${i.q}<button data-act="q" data-k="${k}" data-d="1">+</button></div></div>`}).join("")+`<p class="tot">toplam <b>${TL(total())}</b></p><button class="btn" data-act="go" data-v="checkout">ödemeye geç</button>`:'<p class="pd">sepetin boş.</p><button class="btn" data-act="go" data-v="shop">alışverişe başla</button>'}</div>`,
checkout:()=>`<div class="ttl">${SV.ödeme}</div><div class="pad two"><form id="ck" class="fm"><label>ad soyad<input class="in" name="n" required value="${USER?USER.name:""}"></label><label>e-posta<input class="in" type="email" name="e" required value="${USER?USER.email:""}"></label><label>telefon<input class="in" type="tel" name="t" required></label><label>adres<textarea class="in" name="a" rows="3" required></textarea></label><div class="row2"><label>il<input class="in" name="i" required></label><label>ilçe<input class="in" name="d" required></label></div><button class="btn">ödemeyi tamamla</button><p id="msg" class="msg"></p></form>
<aside class="sm"><h3>sipariş özeti</h3>${CART.map(i=>{const p=byId(i.id);return `<div class="ci"><img src="${img(p)}" alt=""><div>${p.name}<br>beden ${i.s} × ${i.q}</div></div>`}).join("")||"<p>sepet boş.</p>"}<p class="tot">toplam <b>${TL(total())}</b></p>${PAYTR}</aside></div>`,
account:()=>USER?`<div class="ttl">${SV.hesabım}</div><div class="pad"><p class="pd">merhaba ${USER.name} (${USER.email})</p><h3 class="pn">favorilerim</h3><div class="cg">${FAV.length?cards(FAV.map(byId)):"<p>henüz favorin yok.</p>"}</div><button class="btn o" data-act="out">çıkış yap</button></div>`
:`<div class="ttl">${SV.hesabım}</div><div class="pad"><form id="lg" class="fm" style="max-width:420px"><label>ad soyad<input class="in" name="n" required></label><label>e-posta<input class="in" type="email" name="e" required></label><label>şifre<input class="in" type="password" minlength="6" required></label><button class="btn">üye ol / giriş yap</button><p class="msg" style="display:block">şifre bu cihazda saklanmaz. hesap sistemi sunucu bağlanınca açılacak; şimdilik adın, e-postan ve favorilerin bu cihazda tutulur.</p></form></div>`,
contact:()=>`<div class="ttl">${SV.iletişim}</div><div class="pad two"><form id="ct" class="fm"><label>ad<input class="in" name="n" required></label><label>e-posta<input class="in" type="email" name="e" required></label><label>mesaj<textarea class="in" name="m" rows="5" required></textarea></label><button class="btn">gönder</button></form><div class="pd"><p>melongenecommunity@gmail.com</p><p><a href="https://instagram.com/melongene.co" target="_blank" rel="noopener">@melongene.co</a></p><p><a href="${S.slice(0,-1)}" target="_blank" rel="noopener">shopier mağazası</a></p></div></div>`,
kombin:()=>`<div class="ttl">${SV.kombin}</div><div class="pad kb"><div><div class="gt"><button data-act="g" data-g="f" class="${KB.g=="f"?"on":""}">kadın model</button><button data-act="g" data-g="m" class="${KB.g=="m"?"on":""}">erkek model</button></div><div class="kst" id="kst"></div><div class="kc" style="margin-top:10px"><button data-act="kz" data-d="-.06">− küçült</button><button data-act="kz" data-d=".06">+ büyüt</button><button data-act="kx">kaldır</button></div></div><div><div class="kt" id="kt">${[["tümü","tümü"],["ust","üst"],["alt","alt"],["dis","dış giyim"]].map(([t,l])=>`<button data-act="kt" data-t="${t}">${l}</button>`).join("")}</div><div class="kp" id="kp"></div><div id="ks"></div></div></div>`};
const H={search:()=>{const q=$("#q");q.focus();q.oninput=()=>{const v=lc(q.value.trim());$("#sr").innerHTML=v?(cards(PR.filter(p=>lc(p.name+" "+p.cat).includes(v)))||"<p>sonuç yok.</p>"):""}},kombin:kbDraw};
function render(n,a){av.innerHTML=V[n](a);if(H[n])H[n](a);app.scrollTop=0}
function openV(n,a,e){if(app.style.visibility!="visible"){stack=[];document.body.style.overflow="hidden";circ(app,e,1)}stack.push([n,a]);selSz=null;render(n,a)}
function closeApp(e){stack=[];circ(app,e,0,()=>{if(sh.style.visibility!="visible"&&pg.style.visibility!="visible")document.body.style.overflow=""})}
$("#aback").onclick=e=>{stack.pop();if(stack.length){const[n,a]=stack[stack.length-1];render(n,a)}else closeApp(e)};
$("#aclose").onclick=closeApp;
$$("[data-v]:not(.mrow)").forEach(b=>b.onclick=e=>openV(b.dataset.v,null,e));
$("#cg").onclick=e=>{const a=e.target.closest(".cd");if(a){e.preventDefault();openV("product",+a.dataset.p,e)}};
const ACT={
sz:b=>{selSz=b.dataset.s;$$("#szs button").forEach(x=>x.classList.toggle("on",x==b))},
guide:()=>modal(GUIDE),
addc:b=>{const m=$("#msg");if(!selSz){m.textContent="önce bir beden seç.";return}add(+b.dataset.id,selSz);m.textContent="sepete eklendi ✓"},
fav:b=>{const id=+b.dataset.id,i=FAV.indexOf(id);i<0?FAV.push(id):FAV.splice(i,1);store.set("mc_fav",FAV);b.textContent=FAV.includes(id)?"♥ favoride":"♡ favorile"},
komb:b=>{kbAdd(+b.dataset.id);openV("kombin")},
q:b=>{const k=+b.dataset.k,i=CART[k];i.q+=+b.dataset.d;if(i.q<1)CART.splice(k,1);upd();render("cart")},
go:(b,e)=>{if(b.dataset.v=="shop"){closeApp(e);openShop(e)}else openV(b.dataset.v,null,e)},
out:()=>{USER=null;store.set("mc_user",null);render("account")},
g:b=>{KB.g=b.dataset.g;$$(".gt button").forEach(x=>x.classList.toggle("on",x==b));kbDraw()},
kz:b=>{const L=KB.L[KB.sel];if(L){L.w=clamp(L.w+ +b.dataset.d*100,15,120);kbDraw()}},
kx:()=>{if(KB.sel){delete KB.L[KB.sel];KB.sel=null;kbDraw()}},
kt:b=>{KB.t=b.dataset.t;kbDraw()},
kadd:b=>{kbAdd(+b.dataset.id);kbDraw()},
kcart:()=>{Object.values(KB.L).forEach(l=>add(l.id,l.z));openV("cart")}};
av.onclick=e=>{const a=e.target.closest("[data-p]");if(a){e.preventDefault();openV("product",+a.dataset.p,e);return}const b=e.target.closest("[data-act]");if(b&&ACT[b.dataset.act])ACT[b.dataset.act](b,e)};
av.addEventListener("change",e=>{const s=e.target.dataset.s;if(e.target.tagName=="SELECT"&&KB.L[s])KB.L[s].z=e.target.value});
av.addEventListener("submit",e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
  if(f.id=="ck")$("#msg").textContent="PayTR ödeme adımı bağlanınca burada güvenli kart sayfası açılacak. Şimdilik siparişini shopier üzerinden tamamlayabilirsin.";
  else if(f.id=="lg"){USER={name:d.n,email:d.e};store.set("mc_user",USER);render("account")}
  else if(f.id=="ct")location.href=`mailto:melongenecommunity@gmail.com?subject=${encodeURIComponent("melongene.co mesaj - "+d.n)}&body=${encodeURIComponent(d.m+"\\n\\n"+d.n+" ("+d.e+")")}`});
// kayan bantlar: sonsuz döngü (ortadan başlama hatası düzeltildi)
document.fonts.ready.then(()=>$$(".mq .m").forEach(m=>{const u=m.textContent.trim()+" ";m.textContent="";const s=document.createElement("span");s.textContent=u;m.append(s);const w=s.getBoundingClientRect().width;m.dataset.w=w;for(let i=0;i<Math.ceil(innerWidth*2/w)+2;i++)m.append(s.cloneNode(true))}));
