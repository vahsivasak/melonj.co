// ===== v3 · minimal mağaza: yeni sezon, plaka pop-up'ları, kabin, imleç, fiş =====
(()=>{
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
const anyOv=()=>["#shop","#pg","#app"].some(s=>$(s).style.visibility=="visible");
const LOGO=$("nav span svg").outerHTML;
const pad2=n=>String(n).padStart(2,"0");

// ---------- yumuşak kaydırma ----------
$$(".ov").forEach(o=>o.setAttribute("data-lenis-prevent",""));
let lenis=null;
if(!RM&&window.Lenis){try{lenis=new Lenis({lerp:.09,smoothWheel:true});window.__lenis=lenis}catch(e){lenis=null}}

// ---------- hero girişi ----------
requestAnimationFrame(()=>setTimeout(()=>document.body.classList.add("go"),120));

// ---------- plaka ----------
const RIV="<i></i><i></i><i></i><i></i>";
function plateEl(txt,col,tag="div"){const p=document.createElement(tag);p.className="plate";p.style.setProperty("--pc",`var(--${col})`);p.innerHTML=RIV+`<span>${txt}</span>`;return p}
function drop(el,rot,delay=0){if(RM){el.style.rotate=rot+"deg";return}
  el.style.rotate=rot+"deg";
  el.animate([{translate:"0 -110vh",rotate:(rot-22)+"deg"},{translate:"0 14px",rotate:(rot+7)+"deg",offset:.62},{translate:"0 -5px",rotate:(rot-3)+"deg",offset:.8},{translate:"0 0",rotate:rot+"deg"}],{duration:1100,delay,easing:"cubic-bezier(.3,.7,.4,1)",fill:"backwards"})}
function fall(el,dir=1){if(RM){el.remove();return}
  el.animate([{translate:"0 0"},{translate:`${dir*40}px -24px`,offset:.18},{translate:`${dir*120}px 120vh`,rotate:(dir*40)+"deg"}],{duration:900,easing:"cubic-bezier(.5,0,.8,.4)",fill:"forwards"}).onfinish=()=>el.remove()}
const toastBox=$("#toast");
function toast(txt,col="pnk",ms=2000){const p=plateEl(txt,col);toastBox.append(p);drop(p,(Math.random()*8-4)|0);setTimeout(()=>fall(p,Math.random()<.5?-1:1),ms);
  while(toastBox.children.length>3)toastBox.firstChild.remove()}
window.mcToast=toast;

// ---------- karşılama pop-up'ı ----------
const pops=$("#pops");
function welcome(){
  const a=plateEl("yeni sezon ✦ aut26 / win27","yel"),b=plateEl("flört club · loverboy · be chick","pnk"),c=plateEl("mağazaya gir →","lil","button");
  const x=document.createElement("button");x.className="sc";x.setAttribute("aria-label","kapat");a.append(x);
  const all=[c,b,a];all.forEach(p=>pops.append(p));
  drop(c,-3,0);drop(b,5,260);drop(a,-6,520);
  let t;const close=()=>{clearTimeout(t);all.forEach((p,i)=>setTimeout(()=>fall(p,i%2?1:-1),i*90))};
  x.onclick=e=>{e.stopPropagation();close()};
  c.onclick=e=>{close();openShop(e)};
  t=setTimeout(close,11000);const sc=()=>{if(scrollY>innerHeight*.5){removeEventListener("scroll",sc);close()}};addEventListener("scroll",sc,{passive:true})}
if(!ss.get("mc_hi")){ss.set("mc_hi","1");setTimeout(welcome,1500)}

// ---------- yeni sezon ----------
const ns=$("#ns"),nstr=$("#nstr"),win=$("#nswin"),idx=$("#nsidx"),nsN=$("#nsn"),nsName=$("#nsname"),nsPrice=$("#nsprice"),nsBar=$("#nsbar i");
const NI=PR.slice(0,8),N=NI.length;
$("#nstot").textContent="/ "+pad2(N);
nstr.innerHTML=NI.map((p,i)=>`<figure class="ns-c" data-p="${p.id}" style="top:${i*100}%"><img src="${img(p)}" alt="${p.name}"><figcaption><span>${pad2(i+1)} — ${p.name}</span><span>${TL(p.price)}</span></figcaption></figure>`).join("");
idx.innerHTML=NI.map((p,i)=>`<li data-i="${i}"><span>${pad2(i+1)}</span>${p.name}<em>${TL(p.price)}</em></li>`).join("");
const cards=[...nstr.querySelectorAll(".ns-c")],cimgs=cards.map(c=>c.querySelector("img")),lis=$$("#nsidx li");
const plates=$$(".ns-mid .plate"),PR0=[-9,7,-13],PY=[-40,30,70];
win.setAttribute("data-cur","incele");
win.addEventListener("click",e=>{const i=Math.round(cur);openV("product",NI[i].id,e)});
idx.addEventListener("click",e=>{const li=e.target.closest("li");if(!li)return;const r=ns.getBoundingClientRect(),y=scrollY+r.top+(+li.dataset.i/(N-1))*(ns.offsetHeight-innerHeight)+(innerHeight*.35);lenis?lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:"smooth"})});
function sizeNs(){ns.style.height=(innerHeight*.35+(N-1)*innerHeight*.62+innerHeight)+"px"}
sizeNs();addEventListener("resize",sizeNs);
let dropped=false,cur=0,lastI=-1;
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!dropped){dropped=true;plates.forEach((p,i)=>p.animate([{translate:"0 -90vh"},{translate:"0 12px",offset:.7},{translate:"0 0"}],{duration:950,delay:i*140,easing:"cubic-bezier(.3,.7,.4,1)",fill:"backwards"}));io.disconnect()}},{threshold:.15});io.observe(ns)}

// ---------- kabin ----------
const kab=$("#kab"),cL=$(".crt.l"),cR=$(".crt.r"),sign=$(".kb-sign"),kbt=$(".kb-t"),mir=$(".mir"),now=$(".kb-now");
// gerçekçi siyah kadife perde: her perde 13 kıvrım şeridi; açılırken kenara toplanır, hızla orantılı sallanır
const FN=13,FOLDS=[];
[[cL,1],[cR,-1]].forEach(([el,side])=>{for(let i=0;i<FN;i++){const s=document.createElement("i");const hl=34+((i*37)%5)*6;s.style.setProperty("--hl",`rgb(${hl},${hl},${hl})`);el.append(s);FOLDS.push({s,i,side,ph:i*.55+(side<0?1.7:0),w:1+((i*13)%3)*.08})}});
let cE=0,cV=0,swing=0;
function curtain(e,t){const dv=e-cE;cE=e;cV+=(dv*60-cV)*.15;swing+=(Math.min(1,Math.abs(cV)*2.2)-swing)*.08;
  const tt=t/1000,W=cL.offsetWidth,fw=W/FN;
  FOLDS.forEach(o=>{const k=o.side>0?o.i:FN-1-o.i;          // kenardan uzaklık sırası
    const x0=k*fw,x1=k*fw*.1;                                  // kapalı / toplanmış konum
    const x=x0+(x1-x0)*e,sc=1-e*.42;
    const maxA=Math.atan(fw*(.45-.25*e)/Math.max(300,cL.offsetHeight))*57.3;   // şerit genişliğine göre sınır
    const amp=RM?0:Math.min(maxA*1.15,maxA*(.22+swing*1.6+e*(1-e)*1.8))*(.6+k/FN*.5);
    const rot=Math.sin(tt*(1.6+o.w*.3)+o.ph)*amp*o.side;
    const skew=Math.sin(tt*1.1+o.ph*1.3)*amp*.6;
    o.s.style.width=(fw*1.32*o.w)+"px";
    o.s.style.transform=`translateX(${o.side>0?x:-x}px) rotate(${rot.toFixed(3)}deg) skewX(${skew.toFixed(3)}deg) scaleX(${sc.toFixed(3)})`;
    o.s.style.left=o.side>0?"0":"auto";o.s.style.right=o.side>0?"auto":"0";
    o.s.style.zIndex=k+1;
  })}
curtain(0,0);
mir.innerHTML=MSVG.f+'<div class="gls"></div>';
const gls=mir.querySelector(".gls");let kbOn=false,kbI=0;
const pick=s=>{const l=PR.filter(p=>SLOT(p)==s);return l[(Math.random()*l.length)|0]};
function dress(){const set=[["alt",pick("alt")],["ust",pick("ust")]];if(kbI%2)set.push(["dis",pick("dis")]);kbI++;
  gls.innerHTML=set.map(([s,p])=>{const d=DEF[s];return `<div class="gl" style="left:${d.x}%;top:${d.y}%;width:${d.w}%;z-index:${ZI[s]}">${GAR[s](PAS[p.id%4])}</div>`}).join("");
  [...gls.children].forEach((g,i)=>g.animate([{transform:"translate(-50%,-60px) rotate(-6deg)",opacity:0},{transform:"translate(-50%,0)",opacity:1}],{duration:560,delay:i*200,easing:"cubic-bezier(.2,.9,.3,1.35)",fill:"backwards"}));
  now.textContent="deneniyor: "+set.map(([,p])=>p.name).join(" + ")}
setInterval(()=>{if(kbOn&&!document.hidden)dress()},2600);

// ---------- imleç etiketi ----------
const curEl=$("#cur");let tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty;
addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;
  if(e.pointerType!="mouse"){curEl.classList.remove("on");return}
  const t=e.target.closest&&e.target.closest("[data-cur],.cd");
  if(t){curEl.textContent=t.dataset.cur||"incele";curEl.classList.add("on")}else curEl.classList.remove("on")},{passive:true});

// ---------- reveal ----------
const els=$$(".rvl,.col2 .it");
if(RM||!("IntersectionObserver" in window))els.forEach(e=>e.classList.add("shown"));
else{const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("shown");io.unobserve(en.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});els.forEach(e=>io.observe(e))}

// ---------- mıknatıs butonlar ----------
if(!RM)$$(".cta .btn,.kb-t .btn").forEach(b=>{b.addEventListener("pointermove",e=>{if(e.pointerType!="mouse")return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.32}px,${(e.clientY-r.top-r.height/2)*.45}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});

// ---------- tek döngü ----------
const prog=$("#prog"),mqs=$$(".mq");let ly=scrollY,vel=0;
function loop(t){const vh=innerHeight,y=scrollY;
  if(lenis){lenis.raf(t);anyOv()?lenis.isStopped||lenis.stop():lenis.isStopped&&lenis.start()}
  const SH=document.documentElement.scrollHeight-vh;prog.style.transform=`scaleX(${SH>0?y/SH:0})`;
  vel+=((y-ly)-vel)*.2;ly=y;window.__vel=vel;
  if(!RM)mqs.forEach(m=>m.style.transform=`skewX(${cl(-vel*.35,-14,14)}deg)`);
  // yeni sezon
  const r=ns.getBoundingClientRect();
  if(r.bottom>-50&&r.top<vh+50){
    const run=ns.offsetHeight-vh,lead=vh*.35,p=cl((-r.top-lead)/Math.max(1,run-lead),0,1),tilt=1-cl(-r.top/lead,0,1);
    const f=p*(N-1),fi=Math.min(N-2,Math.floor(f)),fr=f-fi,sm=cl((fr-.22)/.56,0,1),target=N>1?fi+sm*sm*(3-2*sm):0;cur+=(target-cur)*(RM?1:.12);
    const h=win.offsetHeight;
    cards.forEach((c,i)=>{const d=i-cur;c.style.transform=`translate3d(0,${-cur*h}px,0)`;if(Math.abs(d)<1.2){cimgs[i].style.transform=`translate3d(0,${d*h*.38}px,0) scale(${1+Math.abs(d)*.12})`}});
    plates.forEach((pl,i)=>{pl.style.rotate=(PR0[i]*tilt).toFixed(2)+"deg";pl.style.transform=`translate3d(${(i==1?24:-18)*tilt}px,${PY[i]*tilt}px,0)`});
    win.style.transform=`scale(${1-tilt*.06}) rotate(${tilt*2}deg)`;
    const ci=cl(Math.round(cur),0,N-1);
    if(ci!=lastI&&(lastI<0||Math.abs(cur-lastI)>.6)){lastI=ci;nsN.textContent=pad2(ci+1);nsName.textContent=NI[ci].name;nsPrice.textContent=TL(NI[ci].price);lis.forEach((l,i)=>l.classList.toggle("on",i==ci));
      if(!RM)nsN.animate([{transform:"translateY(30%)",opacity:0},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"})}
    nsBar.style.transform=`scaleX(${p})`;
  }
  // kabin
  const k=kab.getBoundingClientRect();
  if(k.bottom>0&&k.top<vh){
    const q=cl((-k.top/Math.max(1,k.height-vh)-.08)*1.45,0,1),e=1-Math.pow(1-q,3);
    curtain(e,t);
    const free=q>.5;sign.classList.toggle("free",free);sign.textContent=free?"kabin 01 · boş":"kabin 01 · dolu";
    kbt.style.opacity=cl((q-.45)*3,0,1);kbt.style.transform=`translateY(${(1-cl((q-.45)*3,0,1))*30}px)`;
    if(free&&!kbOn){kbOn=true;dress()}else if(q<.2)kbOn=false;
  }
  cx+=(tx-cx)*.25;cy+=(ty-cy)*.25;curEl.style.left=cx+"px";curEl.style.top=cy+"px";
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);

// ---------- ürün sayfası: etiket + tilt ----------
H.product=id=>{const p=byId(id);$(".pimg").insertAdjacentHTML("beforeend",`<span class="ptag">${TL(p.price)}</span>`)};
av.addEventListener("pointermove",e=>{const b=e.target.closest(".pimg");if(!b||RM)return;const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.setProperty("--ry",x*16+"deg");b.style.setProperty("--rx",-y*16+"deg")});
av.addEventListener("pointerout",e=>{const b=e.target.closest(".pimg");if(b&&!b.contains(e.relatedTarget)){b.style.setProperty("--rx","0deg");b.style.setProperty("--ry","0deg")}});

// ---------- sepete uçuş + pop-up'lar ----------
function bump(){$$("#acart,nav [data-v=cart]").forEach(b=>{b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")})}
function fly(im){const t=$("#acart");if(!im||!t||RM){bump();return}const a=im.getBoundingClientRect(),b=t.getBoundingClientRect();
  const f=document.createElement("img");f.className="fly";f.src=im.src;f.alt="";Object.assign(f.style,{left:a.left+"px",top:a.top+"px",width:a.width+"px",height:a.height+"px"});document.body.append(f);
  const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
  f.animate([{transform:"none",opacity:1},{transform:`translate(${dx*.45}px,${dy*.45-140}px) scale(.42) rotate(-14deg)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.06) rotate(-32deg)`,opacity:.5}],{duration:900,easing:"cubic-bezier(.5,0,.3,1)"}).onfinish=()=>{f.remove();bump()}}
const _addc=ACT.addc;
ACT.addc=(b,e)=>{const ok=!!selSz;_addc(b,e);
  if(!ok){const s=$("#szs");s.classList.remove("shk");void s.offsetWidth;s.classList.add("shk");toast("önce bir beden seç","yel");return}
  fly($(".pimg img"));toast("sepete eklendi ✓","pnk");dispatchEvent(new Event("mc:add"))};
const _kc=ACT.kcart;ACT.kcart=(b,e)=>{_kc(b,e);bump();toast("kombin sepette ✓","mnt")};
const _fav=ACT.fav;ACT.fav=(b,e)=>{_fav(b,e);toast(FAV.includes(+b.dataset.id)?"favorilere eklendi ♥":"favorilerden çıktı","mnt",1600)};

// ---------- fiş (sepet) ----------
const FIS=String(Date.now()%100000).padStart(5,"0");
const BARS=Array.from({length:44},(_,i)=>`<i style="width:${1+((i*7+3)%5>2?2:0)+(i%4==0?1:0)}px"></i>`).join("");
V.cart=()=>{if(!CART.length)return `<div class="ttl">${SV.sepetim}</div><div class="pad"><p class="pd">sepetin boş. yeni sezona bir göz at.</p><button class="btn" data-act="go" data-v="shop">alışverişe başla</button></div>`;
  const again=!!av.querySelector(".rcpt"),d=new Date();
  return `<div class="ttl">${SV.sepetim}</div><div class="pad"><div class="rcpt${again?"":" pr"}"><div class="rc-h">${LOGO}online mağaza · fiş #${FIS}<br>${d.toLocaleDateString("tr-TR")} · ${d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"})}</div>`
  +CART.map((i,k)=>{const p=byId(i.id);return `<div class="rc-r"><img src="${img(p)}" alt=""><div>${p.name}<br><small>beden ${i.s} · ${i.q} × ${TL(p.price)}</small><div class="qty"><button data-act="q" data-k="${k}" data-d="-1" aria-label="azalt">−</button>${i.q}<button data-act="q" data-k="${k}" data-d="1" aria-label="artır">+</button></div></div><span>${TL(p.price*i.q)}</span></div>`}).join("")
  +`<div class="rc-t"><span>toplam</span><b>${TL(total())}</b></div><div class="bc">${BARS}</div><p class="rc-f">teşekkürler ✦ let love destroy you</p></div><button class="btn" data-act="go" data-v="checkout">ödemeye geç</button></div>`};
// ok/yay videosu sadece görünürken oynasın
const rvv=$$("#rv video");
if("IntersectionObserver" in window){const vio=new IntersectionObserver(es=>{const on=es[0].isIntersecting;rvv.forEach(v=>{if(on){const p=v.play();p&&p.catch(()=>{})}else v.pause()})},{threshold:0});vio.observe($("#rv"))}
upd();
})();
