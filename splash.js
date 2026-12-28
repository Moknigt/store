// دخلة MoKnight Store: أيقونة 3D وبعدين دخول على الرئيسية
(()=>{try{if(localStorage.getItem('mk-nosplash'))return}catch(e){}
try{if(sessionStorage.getItem('mk-seen'))return;sessionStorage.setItem('mk-seen','1')}catch(e){}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const host=document.createElement('div');host.id='mk-splash';host.setAttribute('aria-hidden','true');
const root=host.attachShadow({mode:'open'});
root.innerHTML="<style>.orb,#dust,#wave{display:none}\n\n:host{position:fixed;inset:0;z-index:2147483647;cursor:pointer;--s:min(56vw,44vh,260px);font-family:Cairo,system-ui,sans-serif}\n.p{position:fixed;left:50%;top:43%;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);perspective:900px}\n#halo{position:absolute;inset:-55%;border-radius:50%;background:radial-gradient(circle,#b48cffd0 18%,#6a5cff70 36%,#2e8bff30 52%,#0000 70%)}\n#wave{position:absolute;inset:0;border-radius:23%;border:2px solid #c9b6ff;box-shadow:0 0 30px #9a55f8;opacity:0}\n#icon,#icon>*{position:absolute;inset:0}\n#icon{transform-style:preserve-3d}\n#icon div{border-radius:23%}\n#icon svg{width:100%;height:100%;overflow:visible}\n#face{background:linear-gradient(#1b1c48,#2e2674 60%,#5b4fd0);overflow:hidden;box-shadow:inset 0 2px 1px #ffffff40}\n#shine{position:absolute;top:-30%;height:160%;width:26%;left:-60%;background:#fff3;transform:rotate(25deg)}\n#name{position:fixed;left:0;right:0;top:calc(43% + var(--s)*.78);text-align:center;direction:ltr;color:#fff;font-size:calc(var(--s)*.125);font-weight:800;perspective:500px;white-space:pre}\n#name span{display:inline-block;opacity:0;text-shadow:0 3px 0 #4a3aa8,0 0 18px #9a55f8}\n#bg,#dust{position:fixed;inset:0}\n#bg{background:radial-gradient(circle at 50% 44%,#2b2470,#14143a 55%,#090a1c)}\n#dust{perspective:600px;overflow:hidden}\n#dust u{position:absolute;width:5px;height:5px;border-radius:50%;box-shadow:0 0 10px 2px currentColor;background:currentColor}\n.orb{position:absolute;left:25%;top:25%;width:50%;height:50%;border-radius:50%;filter:blur(28px)}\n#floor{position:absolute;left:5%;width:90%;bottom:-24%;height:13%;border-radius:50%;background:radial-gradient(#a77bffaa,#0000 70%)}\n#spec{position:absolute;inset:0}\n</style><div id=\"bg\"></div><div id=\"dust\"></div>\n<div class=\"p\"><div id=\"floor\"></div><div id=\"halo\"></div><div class=\"orb\" id=\"o1\" style=\"background:#14d0ec\"></div><div class=\"orb\" id=\"o2\" style=\"background:#ff4fb4\"></div><div id=\"wave\"></div><div id=\"icon\"></div></div>\n<div id=\"name\"></div>\n<svg width=\"0\" height=\"0\"><defs><linearGradient id=\"g\" gradientUnits=\"userSpaceOnUse\" x1=\"15\" y1=\"75\" x2=\"85\" y2=\"30\"><stop stop-color=\"#14d0ec\"/><stop offset=\".25\" stop-color=\"#4a74ff\"/><stop offset=\".52\" stop-color=\"#9a55f8\"/><stop offset=\".76\" stop-color=\"#ff4fb4\"/><stop offset=\"1\" stop-color=\"#ff9a5c\"/></linearGradient></defs></svg>\n";
document.body.append(host);
let risen=false;

const $=id=>root.getElementById(id),icon=$('icon');
const el=(tag,parent)=>parent.appendChild(document.createElement(tag));
// سُمك الأيقونة
const body=[];for(let i=10;i>0;i--){const d=el('div',icon);d.style.background=i<3?"#8f7df0":`hsl(248 52% ${36-i}%)`;body.push([d,-i*3])}
const face=el('div',icon);face.id='face';el('b',face).id='shine';el('b',face).id='spec';
// الحرف طبقات فوق بعض عشان يبقى مجسم
const layers=[];for(let i=0;i<=8;i++){
 icon.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 100 100" fill="none" stroke="url(#g)" stroke-linecap="round" stroke-linejoin="round"><path class="m" pathLength="1" stroke-width="13" stroke-dasharray="1 2"/><path class="n" fill="url(#g)" stroke="none"/><ellipse class="d" fill="url(#g)" stroke="none"/><path class="v"/></svg>`);
 const s=icon.lastChild;s.style.filter=i<8?`brightness(${.42+i*.035})`:'drop-shadow(0 0 7px #b07cff)';layers.push(s)}
const all=c=>icon.querySelectorAll('.'+c),parts={m:all('m'),n:all('n'),d:all('d'),v:all('v')};
const set=(k,o)=>parts[k].forEach(e=>{for(const a in o)e.setAttribute(a,o[a])});
const letters=[...'MoKnight Store'].map(c=>{const s=el('span',$('name'));s.textContent=c;return s});
const cl=x=>Math.max(0,Math.min(1,x)),p=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,4);
const spring=(t,f,d)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(f*t);
const wob=(t,a,f,d)=>t<=0?0:a*Math.exp(-d*t)*Math.sin(f*t);
const dust=Array.from({length:0},(_,i)=>{const d=el('u',$('dust'));d.style.color=['#14d0ec','#9a55f8','#ff4fb4'][i%3];d.style.left=(i*61%100)+'%';d.style.top=(i*37%100)+'%';return d});
const box=root.querySelector('.p'),END=5.2;
function frame(t){
 // 1) الأيقونة جاية من العمق وبتلف
 const fly=out(p(t,0,1.5)),land=wob(t-1.15,1,11,4),idle=p(t,4,5);
 const rx=mix(65,8,fly)+land*10+idle*Math.sin(t*1.1)*5;
 const ry=mix(-400,-16,fly)+land*14+16*io(p(t,1.9,3.4))+wob(t-3.3,20,8,3)+idle*Math.sin(t*.9)*17;
 const rz=mix(-25,0,fly),z=mix(-2600,0,fly),lift=idle*Math.sin(t*1.6)*6;
 icon.style.transform=`translate3d(0,${lift}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${1+wob(t-1.15,.1,15,5)},${1-wob(t-1.15,.1,15,5)})`;
 body.forEach(([d,bz])=>d.style.transform=`translateZ(${bz}px)`);
 face.style.transform='translateZ(0px)';
 // 2) الحرف بيترسم وبيطلع لبرة
 const draw=io(p(t,1,2)),rise=spring(t-1.25,10,4.5),j=wob(t-2,4,13,5);
 layers.forEach((s,i)=>s.style.transform=`translateZ(${1+i*3*rise}px)`);
 set('m',{d:`M20 72C20 55 20 ${20-j} 31 ${24-j}C40 ${27-j} 42 ${56+j} 50 ${56+j}C58 ${56+j} 60 ${27-j} 69 ${24-j}C80 ${20-j} 80 55 80 72`,'stroke-dashoffset':1-draw,opacity:draw>0?1:0});
 // 3) حتة سايلة بتتمط من الرجل الزرقا
 const k=io(p(t,2.15,2.95)),x=mix(20,41,k),y=72+Math.sin(k*Math.PI)*8,r=mix(6.5,3,k),w=6.5*Math.pow(1-p(k,0,.8),1.6),mx=(20+x)/2,my=(72+y)/2+3*Math.sin(k*Math.PI);
 set('n',{d:`M20 65.5Q${mx} ${my-w} ${x} ${y-r}L${x} ${y+r}Q${mx} ${my+w} 20 78.5Z`,opacity:k>0&&k<.8?1:0});
 set('d',{cx:x,cy:y,rx:r*(1+.3*Math.sin(k*Math.PI)),ry:r*(1-.12*Math.sin(k*Math.PI)),opacity:k>0&&t<3?1:0});
 // 4) وبتتمدد سهم
 const a=spring(t-2.95,12,6),b=spring(t-3.15,12,6),tx=mix(41,50,a),ty=mix(72,81,a),bob=t>4.4?Math.pow(Math.max(0,Math.sin((t-4.4)*3.6)),2)*2.5:0;
 set('v',{d:`M41 ${72+bob}L${tx} ${ty+bob}L${mix(tx,59,b)} ${mix(ty,72,b)+bob}`,'stroke-width':5,opacity:t>=3?1:0});
 // 5) الإضاءة حوالين الأيقونة
 const flash=t>3.3?Math.exp(-(t-3.3)*3):0,h=$('halo');
 h.style.opacity=cl(p(t,.7,1.6)*(.8+.1*Math.sin(t*2.4))+flash*.5);h.style.transform=`scale(${mix(.3,1,out(p(t,.7,1.8)))+flash*.25})`;
 const q=p(t,3.3,4.2),wv=$('wave');wv.style.opacity=q>0&&q<1?1-q:0;wv.style.transform=`scale(${1+out(q)*1.1})`;
 $('shine').style.left=mix(-60,160,io(p(t,3.4,4.3)))+'%';
// إضاءة بتلف مع الأيقونة
 $('spec').style.background=`radial-gradient(circle at ${50-ry%360*1.4}% ${20+rx*.6}%,#ffffff45,#0000 48%)`;
 [$('o1'),$('o2')].forEach((o,i)=>{const g=t*1.7+i*Math.PI;o.style.transform=`translate(${Math.cos(g)*85}%,${Math.sin(g)*45}%)`;o.style.opacity=.75*p(t,1,2)*(1-p(t,END,END+.5))});
 dust.forEach((d,i)=>{const z=((i*97+t*170)%900)-600;d.style.transform=`translateZ(${z}px)`;d.style.opacity=cl((z+600)/300)*(1-p(t,END,END+.6))});
 // 7) الدخول للبرنامج: الأيقونة بتطير لمكانها فوق والشاشة بتتبني
   const go=io(p(t,END,END+.6));
 box.style.transform=`scale(${1-.35*go})`;box.style.opacity=1-go;
 h.style.opacity*=1-go;$('bg').style.opacity=1-go;$('floor').style.opacity=cl(p(t,1,1.6))*(1-go);
 $('name').style.opacity=1-p(t,END,END+.3);
 // 6) الاسم حرف حرف بيتقلب
 letters.forEach((l,i)=>{const u=t-3.35-i*.045,k=spring(u,11,6);l.style.opacity=cl(u*5);l.style.transform=`translateY(${(1-k)*18}px) rotateX(${(1-k)*-95}deg)`});
}
// الصفحة واقفة ومستخبية لحد ما الدخلة تخلص
const hold=document.createElement('style');
hold.textContent='body>*:not(#mk-splash){visibility:hidden!important;animation-play-state:paused!important}';
document.head.append(hold);
let raf,last,time=0,shown=false;
const enter=el=>el&&el.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out',fill:'backwards'});
const home=()=>document.querySelectorAll('main>*').forEach(enter);
const reveal=()=>{if(shown)return;shown=true;hold.remove();
 const gate=document.getElementById('mk-gate');
 if(!gate){home();return}
 enter(gate.querySelector('.b'));
 new MutationObserver((_,o)=>{if(!gate.isConnected){o.disconnect();home()}}).observe(document.body,{childList:true})};
// الوقت بيتحسب فريم بفريم، فلو الموبايل وقف لحظة الحركة ما تنطش
const step=n=>{time+=Math.min(n-(last??n),34)/1000*2.1;last=n;frame(time);if(time>=END+.33)reveal();if(time<END+.6)raf=requestAnimationFrame(step);else{reveal();host.remove()}};
host.style.pointerEvents='auto';host.onclick=()=>{if(time<END)time=END};
frame(0);
const start=()=>requestAnimationFrame(()=>requestAnimationFrame(t=>{raf=requestAnimationFrame(step)}));
if(document.readyState==='complete')start();else addEventListener('load',start,{once:true});
})();
