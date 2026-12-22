const lc=s=>s.toLocaleLowerCase("tr");
const pic=(p,i)=>{const a=POOL[lc(p[3])];return IMG[a[i%a.length]]};
const G=[["yeni gelenler",P.slice(0,8),"Sezonun en yeni parçaları."],["gözde ürünler",P.filter(p=>BEST.includes(p[2])),"Bizim seçtiklerimiz."],["tüm ürünler",P,"Bütün koleksiyon tek sayfada."],
...["pantolon","sweatshirt","crop","ceket","tişört","şort"].map(c=>[c,P.filter(p=>lc(p[3])==c),"Oversize kesimler, kendi evrenimiz."])];
const BG=["var(--pnk)","var(--yel)","var(--mnt)","var(--lil)"];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$("[data-k]").forEach(i=>i.src=IMG[i.dataset.k]);
$("#menu").innerHTML=G.map((g,i)=>`<button class="mrow" data-g="${i}">${SV[g[0]]}<i>${g[1].length}</i></button>`).join("")+[["kombin","kombin"],["iletişim","contact"],["hesabım","account"]].map(([k,v])=>`<button class="mrow" data-v="${v}">${SV[k]}<i>→</i></button>`).join("");
// manifest words
const mf=$("#mf");mf.innerHTML=mf.textContent.split(" ").map(w=>`<span>${w}</span>`).join(" ");const ws=$$("#mf span");
// pointer + dots
const dots=$$(".dot"),pos=dots.map(()=>[innerWidth/2,innerHeight/2]);let px=innerWidth/2,py=innerHeight/2,pvx=0,pvy=0,mxn=0;
addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY;mxn=e.clientX/innerWidth-.5;dots.forEach(d=>d.style.opacity=e.pointerType=="mouse"?1:0)});
const pv=$("#pv");
$("#menu").addEventListener("pointerover",e=>{const r=e.target.closest(".mrow");if(!r)return;const g=G[r.dataset.g];if(g&&g[1][0]){pv.src=pic(g[1][0],0);pv.style.opacity=1}});
$("#menu").addEventListener("pointerleave",()=>pv.style.opacity=0);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function tick(){
  const y=scrollY,vh=innerHeight;
  $("#h").style.transform=`translateY(${y*.25}px) scale(${1+y/vh*.08}) translateX(${mxn*-24}px)`;
  $("#ht").style.transform=`translateY(${-y*.18}px) translateX(${mxn*30}px)`;
  $$(".mq .m").forEach(m=>{const w=+m.dataset.w;if(!w)return;const o=(y*.5)%w;m.style.transform=`translateX(${m.classList.contains("r")?o-w:-o}px)`});
  const mr=mf.getBoundingClientRect(),p=clamp((vh*.85-mr.top)/(mr.height+vh*.35));
  ws.forEach((w,i)=>w.classList.toggle("on",i/ws.length<p*1.1));
  $$("[data-s]").forEach(el=>{const r=el.parentElement.getBoundingClientRect();const c=r.top+r.height/2-vh/2;el.style.transform=`translateY(${c*el.dataset.s}px) rotate(${c*el.dataset.s*.02}deg)`});
  const rv=$("#rv").getBoundingClientRect(),q=clamp(-rv.top/(rv.height-vh));
  $("#rv .rvw").style.clipPath=`circle(${5+q*100}vmax at 50% 50%)`;
  dots.forEach((d,i)=>{const k=[.18,.11,.06][i];pos[i][0]+=(px-pos[i][0])*k;pos[i][1]+=(py-pos[i][1])*k;d.style.transform=`translate(${pos[i][0]-13}px,${pos[i][1]-13}px)`});
  pvx+=(px-pvx)*.2;pvy+=(py-pvy)*.2;pv.style.left=pvx+"px";pv.style.top=pvy+"px";
  requestAnimationFrame(tick)}
tick();
// circle wipes
function circ(el,e,inn,done){const x=(e&&e.clientX)||innerWidth/2,y=(e&&e.clientY)||innerHeight/2,R=Math.hypot(innerWidth,innerHeight)+10;
  const a=`circle(0px at ${x}px ${y}px)`,b=`circle(${R}px at ${x}px ${y}px)`;
  if(inn){el.style.visibility="visible";el.scrollTop=0}
  el.animate(inn?[{clipPath:a},{clipPath:b}]:[{clipPath:b},{clipPath:a}],{duration:650,easing:"cubic-bezier(.7,0,.2,1)",fill:"forwards"}).onfinish=()=>{if(!inn)el.style.visibility="hidden";done&&done()}}
const sh=$("#shop"),pg=$("#pg");
const openShop=e=>{document.body.style.overflow="hidden";circ(sh,e,1)};
const closeShop=e=>{pv.style.opacity=0;if(pg.style.visibility=="visible")circ(pg,e,0);circ(sh,e,0,()=>document.body.style.overflow="")};
$("#open").onclick=openShop;$("#open2").onclick=openShop;$("#close").onclick=closeShop;$("#close2").onclick=closeShop;
$("#back").onclick=e=>circ(pg,e,0,()=>{if(sh.style.visibility!="visible")document.body.style.overflow=""});
function openG(i,e){const g=G[i];pv.style.opacity=0;document.body.style.overflow="hidden";$$(".ov .scr").forEach(m=>m.remove());
  pg.style.background=BG[i%4];$("#pt").innerHTML=SV[g[0]];$("#pi").textContent=g[2]+" "+g[1].length+" parça.";
  $("#cg").innerHTML=g[1].map((p,j)=>`<a class="cd" href="#" data-p="${p[2]}"><img src="${pic(p,j)}" alt="${p[0]}"><span class="pn">${p[0]}</span><em>${p[1]} TL</em></a>`).join("");
  circ(pg,e,1);$$("#cg .cd").forEach((c,j)=>c.animate([{opacity:0,transform:"translateY(50px) rotate(3deg)"},{opacity:1,transform:"none"}],{duration:600,delay:350+j*60,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"}))}
$("#menu").onclick=e=>{const r=e.target.closest(".mrow");if(!r)return;r.dataset.v?openV(r.dataset.v,null,e):openG(+r.dataset.g,e)};
