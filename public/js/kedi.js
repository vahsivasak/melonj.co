// ===== melongene kedisi · davranış motoru =====
// Klipler video karelerinden (12 fps) üretildi. Hepsi aynı "dünyaya" hizalı: aynı ölçek, aynı zemin, aynı merkez.
// Geçişler ya aynı klibin içinde ileri/geri oynatma ya da kısa çapraz geçiş (dissolve) ile yapılır.
(()=>{
const M=window.MCAT;if(!M)return;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const C=M.clips;
const box=document.createElement("div");box.id="mcat";
box.innerHTML='<div class="mew" role="dialog" aria-live="polite"></div><b class="zz" aria-hidden="true">z z z</b><canvas aria-hidden="true"></canvas><div class="hit" role="button" tabindex="0" aria-label="melongene kedisi"></div>';
document.body.append(box);
const cv=box.querySelector("canvas"),ctx=cv.getContext("2d"),hit=box.querySelector(".hit"),bub=box.querySelector(".mew");

// ---------- görseller (tembel yükleme) ----------
const IMG={};
function load(name){const c=C[name];if(IMG[name])return IMG[name].p;
  const im=new Image();const p=new Promise(r=>{im.onload=()=>r(true);im.onerror=()=>r(false)});im.decoding="async";im.src=c.src;IMG[name]={im,p,ok:false};p.then(ok=>IMG[name].ok=ok);return p}
const ready=n=>IMG[n]&&IMG[n].ok;

// ---------- yerleşim ----------
let W=0,H=0,K=1,GX=0,GY=0,DPR=1;
function layout(){const mob=innerWidth<620;
  const sitH=mob?M.sitH*0.62:M.sitH;          // oturan kedinin CSS yüksekliği
  K=sitH/M.ref;                                 // sprite px -> CSS px
  W=Math.ceil((M.maxX-M.minX)*K)+12;H=Math.ceil(M.maxH*K)+10;
  GX=W-6-M.maxX*K;GY=H-4;
  box.style.width=W+"px";box.style.height=H+"px";
  DPR=Math.min(2,devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+"px";cv.style.height=H+"px"}
layout();addEventListener("resize",layout);

// ---------- çizim ----------
function drawFrame(name,f,alpha,breathe){const c=C[name],I=IMG[name];if(!I||!I.ok||alpha<=0)return;
  const i0=Math.max(0,Math.min(c.n-1,Math.floor(f))),i1=Math.min(c.n-1,i0+1),fr=Math.min(1,Math.max(0,f-i0));
  const sw=c.fw,sh=c.fh,dw=sw*c.s*K,dh=sh*c.s*K,dx=GX-c.ax*c.s*K,dy=GY-c.ay*c.s*K;
  ctx.save();ctx.scale(DPR,DPR);
  if(breathe){ctx.translate(0,GY);ctx.scale(1+breathe*.4,1-breathe);ctx.translate(0,-GY)}
  const put=(i,a)=>{if(a<=0.01)return;ctx.globalAlpha=a;const col=i%c.cols,row=(i/c.cols)|0;ctx.drawImage(I.im,col*sw,row*sh,sw,sh,dx,dy,dw,dh)};
  if(i1==i0||fr<.04)put(i0,alpha);else if(fr>.96)put(i1,alpha);else{put(i0,alpha);put(i1,alpha*fr)}
  ctx.restore()}

// ---------- oynatıcı ----------
// adım: {c:klip, a:başlangıç, b:bitiş, sp:hız} | {c, f:kare, hold:ms}  — a>b ise geri oynar
let cur=null,q=[],f=0,stepT=0,fade=null,state="sit",holdUntil=0,onDone=null;
const sitFrame={c:"sit",f:0};
function run(steps,then){q=steps.slice();onDone=then||null;next()}
function next(){const s=q.shift();if(!s){const d=onDone;onDone=null;if(d)d();return}
  if(cur&&cur.c!==s.c){fade={c:cur.c,f:f,t:0,dur:s.fade||420}}
  cur=s;f=s.hold!=null?s.f:s.a;stepT=performance.now();holdUntil=s.hold!=null?stepT+s.hold:0;
  load(s.c)}
const R=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[(Math.random()*a.length)|0];

// ---------- davranışlar ----------
const L=n=>C[n].n-1;
const BELLY=Math.min(60,L("play")),SQ=[Math.min(48,L("play")),Math.min(72,L("play"))];
let busy=false;
const B={
 // oturma
 sitIdle:()=>{state="sit";run([{c:"sit",f:0,hold:R(1500,3500)}],choose)},
 lookAround:()=>{state="sit";run([{c:"sit",a:0,b:L("sit"),sp:R(.7,.9)},{c:"sit",f:L("sit"),hold:R(400,1200)},{c:"sit",f:0,hold:R(800,2000),fade:450}],choose)},
 groom:()=>{state="sit";run([{c:"groom",a:0,b:C.groom.end,sp:R(.85,1)},{c:"sit",f:0,hold:R(1000,2500),fade:480}],choose)},
 // gerinme -> geri otur ya da uykuya dal
 stretch:()=>run([{c:"yawn",a:0,b:L("yawn"),sp:R(.7,.85)},{c:"yawn",f:L("yawn"),hold:R(400,900)}],()=>{
   if(Math.random()<.5){state="nap";run([{c:"nap",a:0,b:L("nap"),sp:R(.65,.8),fade:750}],B.loafSleep)}
   else run([{c:"yawn",a:L("yawn"),b:0,sp:.85},{c:"sit",f:0,hold:R(1000,2500),fade:360}],()=>{state="sit";choose()})}),
 yawnBack:()=>run([{c:"yawn",a:0,b:L("yawn"),sp:.9},{c:"yawn",f:L("yawn"),hold:500},{c:"yawn",a:L("yawn"),b:0,sp:.95},{c:"sit",f:0,hold:R(1000,2000),fade:360}],()=>{state="sit";choose()}),
 // uzanma
 lieDown:()=>{state="lie";run([{c:"lie",a:0,b:L("lie"),sp:R(.65,.8)}],B.lieIdle)},
 lieIdle:()=>{state="lie";run([{c:"lie",f:L("lie"),hold:R(2500,6000)}],()=>Math.random()<.5?B.lieSleep():B.rise())},
 lieSleep:()=>{state="sleepFlat";run([{c:"doze",a:0,b:L("doze"),sp:R(.5,.65)},{c:"doze",f:L("doze"),hold:R(5000,12000)}],B.dozeWake)},
 dozeWake:()=>{state="lie";run([{c:"doze",a:Math.floor(cur&&cur.c=="doze"?f:L("doze")),b:0,sp:.8}],B.lieIdle)},
 rise:()=>{state="lie";run([{c:"lie",a:L("lie"),b:0,sp:R(.75,.9)},{c:"sit",f:0,hold:R(1000,2500),fade:400}],()=>{state="sit";choose()})},
 // önden yatıp uyuma
 loafSleep:()=>{state="loaf";load("play");run([{c:"nap",f:L("nap"),hold:R(5000,11000)}],()=>Math.random()<.55&&ready("play")?B.curl():B.wakeFromLoaf())},
 wakeFromLoaf:()=>{state="waking";run([{c:"nap",a:L("nap"),b:0,sp:R(.8,.95)},{c:"yawn",f:L("yawn"),hold:250,fade:700},{c:"yawn",a:L("yawn"),b:0,sp:.9},{c:"sit",f:0,hold:R(1200,2500),fade:360}],()=>{state="sit";choose()})},
 // kıvrılma -> göbek
 curl:()=>{state="curl";run([{c:"play",f:0,hold:R(3500,8000),fade:900}],()=>Math.random()<.7?B.belly():B.uncurl())},
 belly:(fast)=>{state="belly";run([{c:"play",a:Math.floor(cur&&cur.c=="play"?f:0),b:BELLY,sp:fast?1.25:R(.75,.9)},{c:"play",f:BELLY,hold:R(2000,4500)}],()=>Math.random()<.5?B.lickSide():B.recurl())},
 lickSide:()=>{state="belly";run([{c:"play",a:BELLY,b:L("play"),sp:R(.8,.95)},{c:"play",f:L("play"),hold:R(1500,3500)}],B.recurl)},
 recurl:()=>{state="curl";run([{c:"play",a:Math.floor(cur&&cur.c=="play"?f:BELLY),b:0,sp:1.15},{c:"play",f:0,hold:R(3000,7000)}],()=>Math.random()<.5?B.belly():B.uncurl())},
 uncurl:()=>{state="loaf";run([{c:"nap",f:L("nap"),hold:400,fade:900}],B.wakeFromLoaf)},
 squirm:()=>{state="belly";run([{c:"play",a:Math.floor(f),b:SQ[1],sp:1.7},{c:"play",a:SQ[1],b:SQ[0],sp:1.9},{c:"play",a:SQ[0],b:BELLY,sp:1.5},{c:"play",f:BELLY,hold:R(1500,3000)}],B.recurl)},
};
const NEED={lookAround:["sit"],groom:["groom"],stretch:["yawn","nap"],lieDown:["lie","doze"],sitIdle:["sit"]};
function choose(){state="sit";
  const w0=[["sitIdle",2],["lookAround",3],["groom",2.2],["stretch",1.6],["lieDown",1.8]];
  const w=w0.filter(([k])=>NEED[k].every(ready));
  let t=w.reduce((s,x)=>s+x[1],0)*Math.random();for(const [k,v] of w){if((t-=v)<=0){B[k]();return}}B.sitIdle()}

// ---------- kullanıcı ----------
let CH=[],bt=0;
function say(t,ch=[],auto=0){CH=ch;bub.innerHTML=`<button class="x" aria-label="kapat">×</button><p>${t}</p>`+(ch.length?`<p>${ch.map((a,i)=>`<button data-i="${i}">${a[0]}</button>`).join("")}</p>`:"");bub.classList.add("on");clearTimeout(bt);bt=setTimeout(hide,auto||(ch.length?15000:6000))}
const hide=()=>bub.classList.remove("on");
bub.onclick=e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();if(b.classList.contains("x")){hide();return}CH[+b.dataset.i][1]()};
addEventListener("keydown",e=>{if(e.key=="Escape")hide()});
const MAIN=()=>[["nereden alırım?",()=>say("şimdilik ödeme shopier üzerinden. bir parçaya tıkla, ürün sayfasında shopier linki var.",[["mağazaya git",()=>{hide();openShop()}],["tamam",hide]])],
 ["yeni parçalar",()=>{hide();openG(0)}],["gözde ürünler",()=>{hide();openG(1)}],
 ["beden / kargo?",()=>say("ürün sayfasında beden tablosu ve “bedenimi nasıl seçmeliyim?” rehberi var. kargo için melongenecommunity@gmail.com'a yaz.",[["tamam",hide]])]];
const sleeping=()=>["sleepFlat","loaf","curl","nap"].includes(state);
const holding=()=>cur&&cur.hold!=null;
// samimi cümleler (pozuna göre)
const T={
 sit:["ne oldu yine? :)","tamam, bir saniye… buradayım.","iyi günler! nasıl yardımcı olayım?","beni okşa, ben de sorunu cevaplayayım.","miyav. bir şey mi arıyorsun?","yine mi sen? hoş geldin :)","mrrr… dinliyorum.","patimi yalıyordum ama olsun, sor bakalım.","kabine girdin mi? yakışır bence.","sepete bir göz attın mı?"],
 lie:["tam uzanmıştım… ne oldu?","buradayım, buradayım. sor bakalım.","beni okşarsan cevap veririm.","mrr, rahatım yerinde. ne lazım?"],
 sleep:["hm? uyuyordum… ne oldu?","beş dakika daha… tamam, sor.","rüyamda yeni sezonu görüyordum. ne lazım?","mrr… uyandırdın ama affettim."],
 curl:["mrrr… göbek mi? tamam tamam.","göbeğimi gördün, artık sorunu cevaplamak zorundayım.","hıı? okşa bakalım, sonra konuşuruz."],
 belly:["hihi! gıdıklanıyorum!","mrrrp! orası olmaz!","tamam yeter, gıdıklanıyorum! sor bakalım.","göbek serbest, soru serbest."],
 busy:["geliyorum, geliyorum…","bir saniye, işim var :)"]};
let lastLine="";
function line(k){const a=T[k]||T.sit;let l;do{l=pick(a)}while(a.length>1&&l===lastLine);lastLine=l;return l}
function tap(){
  const menu=MAIN();
  switch(state){
    case "curl": B.belly(true);say(line("curl"),menu);break;
    case "belly": B.squirm();say(line("belly"),menu);break;
    case "loaf": case "nap": if(ready("play")){state="curl";run([{c:"play",f:0,hold:700,fade:800}],()=>B.belly(true))}else B.wakeFromLoaf();say(line("sleep"),menu);break;
    case "sleepFlat": B.dozeWake();say(line("sleep"),menu);break;
    case "lie": if(holding()){Math.random()<.5?B.rise():B.lieSleep()}say(line("lie"),menu);break;
    case "waking": say(line("busy"),menu);break;
    default:
      if(holding()){pick([B.yawnBack,B.lookAround,B.lieDown,B.groom])()}
      say(line("sit"),menu);
  }
}
hit.addEventListener("click",tap);
hit.addEventListener("keydown",e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();tap()}});
addEventListener("mc:add",()=>say(sleeping()?"zzz… (sepete eklendi, kedi uyuyor.)":"iyi seçim. sepette seni bekliyor.",[["sepete git",()=>{hide();openV("cart")}],["alışverişe devam",hide]],7000));
window.mcCat={say,run,B,get state(){return state}};

// ---------- döngü ----------
let last=performance.now(),started=false;
function tick(t){requestAnimationFrame(tick);if(document.hidden){last=t;return}
  const dt=Math.min(.1,(t-last)/1000);last=t;if(!cur)return;
  if(!ready(cur.c))return;
  if(!started){started=true;box.classList.add("on")}
  // ilerleme
  if(cur.hold!=null){if(t>=holdUntil)next()}
  else{const dir=cur.b>=cur.a?1:-1;f+=dir*M.fps*(cur.sp||1)*dt*(RM?0:1);
    if(RM||(dir>0&&f>=cur.b)||(dir<0&&f<=cur.b)){f=cur.b;next()}}
  // çizim
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
  const br=(cur.hold!=null&&!RM)?Math.sin(t/ (sleeping()?900:700))*(sleeping()?.012:.006):0;
  if(fade){fade.t+=dt*1000;const k=Math.min(1,fade.t/fade.dur);drawFrame(fade.c,fade.f,1-k,0);drawFrame(cur.c,f,k,br);if(k>=1)fade=null}
  else drawFrame(cur.c,f,1,br);
  box.classList.toggle("sl",sleeping()&&cur.hold!=null);
  // tıklama alanı: o anki klibin kapladığı alan
  const c=C[cur.c],bb=c.bb;hit.style.left=(GX+(bb[0]-c.ax)*c.s*K)+"px";hit.style.top=(GY+(bb[1]-c.ay)*c.s*K)+"px";hit.style.width=((bb[2]-bb[0])*c.s*K)+"px";hit.style.height=((bb[3]-bb[1])*c.s*K)+"px";
}
// başlangıç: önce oturma klibini yükle, sonra diğerlerini sırayla arka planda
load("sit").then(()=>{run([{c:"sit",f:0,hold:1500}],choose);
  const rest=Object.keys(C).filter(n=>!["sit","play"].includes(n));
  setTimeout(()=>rest.reduce((p,n)=>p.then(()=>load(n)),Promise.resolve()),1500)});
requestAnimationFrame(tick);
})();
