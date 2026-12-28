
const $=s=>document.querySelector(s),body=document.body,pic=$("#pic"),audio=new Audio(),clips=Object.fromEntries(DATA.clips.map(c=>[c.id,c]));
let cur=null,next=null,greeted=false,idle=performance.now(),timer=0,picN=-1,big=null,spans=[];
const qBtn=id=>document.querySelector(`.q[data-id="${id}"]`),main=()=>next||cur;
let num=0;for(const c of DATA.clips){if(!c.q)continue;num++;const li=document.createElement("li"),b=document.createElement("button");b.className="q";b.dataset.id=c.id;b.setAttribute("aria-pressed","false");b.append(c.q,document.createElement("i"));b.onclick=()=>ask(c.id);li.append(b);$("#qs").append(li);
  const k=String(num);addEventListener("keydown",e=>{if(e.key===k&&!e.repeat)ask(c.id);});}
$("#srcs").innerHTML=DATA.sources;
function mark(){const m=main();document.querySelectorAll(".q").forEach(b=>{const on=!!m&&b.dataset.id===m.id;b.setAttribute("aria-pressed",String(on));if(!on)b.lastChild.style.transform="scaleX(0)";});}
function picture(n){const L=DATA.pictures[main().id]||[];if(n===picN||!L[n])return;picN=n;const p=L[n],im=new Image();im.src=p.src;im.alt=p.cap;if(p.wide)im.className="wide";big=p;pic.append(im);im.decode().catch(()=>{}).then(()=>requestAnimationFrame(()=>{im.classList.add("show");[...pic.children].forEach(o=>{if(o!==im){o.classList.remove("show");setTimeout(()=>o.remove(),950);}});}));$("#cap").textContent=p.cap+" "+p.credit;}
function open(c){pic.replaceChildren();picN=-1;$("#who").textContent=c.who==="d"?"Devonov, o‘z tarjimai holidan":"Hikoyachi";const s=$("#say");s.replaceChildren();spans=c.text.split(" ").map(w=>{const e=document.createElement("span");e.textContent=w;s.append(e," ");return e;});$("#end").textContent="Javobni to‘xtatish";picture(0);body.classList.add("on");}
function play(c){cur=c;audio.src=c.audio;audio.play().catch(e=>{console.error("audio",e);stop();});}
function ask(id){const c=clips[id],same=main()&&main().id===id;clearTimeout(timer);audio.pause();cur=next=null;if(same)return stop();
  if(c.who==="d"&&!greeted){greeted=true;next=c;play(clips.salom);}else play(c);open(c);mark();}
function stop(){clearTimeout(timer);audio.pause();cur=next=null;body.classList.remove("on");mark();idle=performance.now();}
audio.addEventListener("ended",()=>{if(next){const n=next;timer=setTimeout(()=>{next=null;play(n);mark();},350);return;}
  if(!cur)return;qBtn(cur.id).classList.add("done");spans.forEach(e=>e.classList.add("s"));$("#end").textContent="Yopish";timer=setTimeout(stop,9000);});
$("#end").onclick=stop;$("#src").onclick=()=>{stop();$("#dlg").showModal();};
pic.onclick=()=>{if(!big)return;$("#big img").src=big.src;$("#big img").alt=big.cap;$("#big p").textContent=big.cap+" "+big.credit;$("#big").showModal();};
document.querySelectorAll("dialog").forEach(d=>{d.querySelector(".btn").onclick=()=>d.close();d.addEventListener("click",e=>{if(e.target===d)d.close();});});
addEventListener("contextmenu",e=>e.preventDefault());addEventListener("wheel",e=>{if(e.ctrlKey)e.preventDefault();},{passive:false});addEventListener("dragstart",e=>e.preventDefault());

const stage=$("#stage"),at=(a,f)=>{const i=Math.floor(f);return(a[i]||0)+((a[i+1]||0)-(a[i]||0))*(f-i);};
let drag=null,yaw=0,until=0,rect=null,last=0,fig=null;const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
stage.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:fig?fig.st.yaw:0};yaw=drag.y;stage.setPointerCapture(e.pointerId);});
stage.addEventListener("pointermove",e=>{if(drag)yaw=drag.y+(e.clientX-drag.x)/(rect?rect.width:600)*4.2;});
["pointerup","pointercancel"].forEach(t=>stage.addEventListener(t,()=>{drag=null;until=0;}));
addEventListener("keydown",e=>{const d=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;if(!d||!fig)return;until=0;fig.push(d*1.7);});
function target(){const cv=$("#cv"),vw=cv.clientWidth||innerWidth,vh=cv.clientHeight||innerHeight,b=stage.getBoundingClientRect(),r={left:b.left,top:b.top,width:b.width,height:b.height};if(body.classList.contains("on")){const s=$("#sheet"),p=vh>=vw;if(p)r.height=vh-s.offsetHeight-r.top;else r.width=vw-s.offsetWidth-r.left-vw*.012;}else if(vh<vw)r.height-=vh*.035;return r;}
function loop(ms){requestAnimationFrame(loop);const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;const g=target(),k=1-Math.exp(-dt*3.2);if(!rect)rect=g;else for(const q in g)rect[q]+=(g[q]-rect[q])*k;
  const on=cur&&cur.who==="d"&&!audio.paused,f=(audio.currentTime+.04)*30;
  fig.frame(ms,{open:on?at(cur.open,f):0,round:on?at(cur.round,f):0,talk:on?1:0,shot:body.classList.contains("on")?1:0,yaw,held:!!drag||ms<until,rect,calm});
  if(cur&&!next&&!audio.paused&&audio.duration){const p=audio.currentTime/audio.duration,L=DATA.pictures[cur.id]||[];qBtn(cur.id).lastChild.style.transform=`scaleX(${p})`;picture(Math.min(L.length-1,Math.floor(p*L.length)));
    const n=cur.when?cur.when.filter(w=>w<=audio.currentTime+.05).length:Math.ceil(p*spans.length);spans.forEach((e,i)=>e.classList.toggle("s",i<n));}
  if(cur||drag||document.querySelector("dialog[open]")&&ms-idle<120000){if(cur||drag)idle=ms;}else if(ms-idle>60000){idle=ms;greeted=false;document.querySelectorAll(".q").forEach(b=>b.classList.remove("done"));document.querySelectorAll("dialog[open]").forEach(d=>d.close());}}
window.devonov={ask,stop,audio,get state(){return{cur:cur&&cur.id,next:next&&next.id,pic:picN,t:audio.currentTime,open:fig.st.open,yaw:fig.st.yaw,shot:fig.st.shot};},turn(v){yaw=v;until=performance.now()+1e4;},get fig(){return fig;}};
const hint=$("#hint"),hintText=hint.textContent;hint.textContent="3D qomat yuklanmoqda…";
async function loadModel(){const r=await fetch("model.json");if(!r.ok)throw new Error("model.json "+r.status);if(!r.body)return r.json();
  const rd=r.body.getReader(),dec=new TextDecoder(),out=[];let got=0,shown=-1;for(;;){const{done,value}=await rd.read();if(done)break;got+=value.length;out.push(dec.decode(value,{stream:true}));const p=Math.min(99,Math.floor(got/12967886*100));if(p!==shown){shown=p;hint.textContent="3D qomat yuklanmoqda: "+p+"%";}}
  return JSON.parse(out.join("")+dec.decode());}
loadModel().then(m=>createFigure($("#cv"),m)).then(f=>{fig=f;hint.textContent=hintText;requestAnimationFrame(loop);}).catch(e=>{console.error(e);$("#hint").textContent="3D qomatni ochib bo‘lmadi. Savollarga javob baribir ishlaydi.";});
