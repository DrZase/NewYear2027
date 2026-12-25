// ПОДПИСИ можно менять здесь. Порядок строк = порядок на ёлке сверху вниз.
// [номер фото, подпись, центр лица X, центр лица Y, ширина кадрирования, высота/ширина]
const PHOTOS = [
 [7,'Самая любимая',.67,.48,.8,4/3],
 [2,'Всегда красивая',.52,.47,.7,4/3],
 [3,'Наша первая зима',.49,.375,.3,4/3],
 [4,'Улыбака',.62,.66,.42,4/3],
 [5,'Любимка',.63,.46,.6,.75],
 [12,'Спящая красавица',.68,.25,.4,4/3],
 [1,'Работяжка',.34,.48,.42,.75],
 [8,'Хихик',.41,.37,.52,4/3],
 [9,'Тестики',.5,.38,.95,4/3],
 [10,'В баранке',.58,.28,.55,4/3],
 [11,'Красотка',.27,.39,.6,4/3],
];
const POS=[[200,145],[155,240],[245,240],[112,335],[200,335],[288,335],[105,430],[200,430],[295,430],[140,525],[260,525]];
const $=s=>document.querySelector(s), tree=$('#tree');

// гирлянда, нити и игрушки
let deco='';
[[195,55],[290,95],[385,130],[480,160],[575,180]].forEach(([y,h])=>{
 const d=`M${200-h} ${y-12}Q200 ${y+22} ${200+h} ${y-22}`;
 ['#E9C46A','#FF5A6E','#5AB8FF','#6EE7A0'].forEach((c,i)=>deco+=`<g class="light" stroke="${c}" stroke-dashoffset="${-17*i}" style="animation-delay:${-1.2*i}s"><path class="halo" d="${d}"/><path d="${d}"/></g>`);
});
POS.forEach(([x,y])=>deco+=`<path d="M${x} ${y-55}V${y}" stroke="#E9C46A" stroke-width="1.5"/>`);
[[200,90],[140,175],[260,175],[95,275],[305,275],[155,383],[247,383],[70,385],[330,385],[65,490],[335,490],[70,555],[330,555],[200,525],[200,575]].forEach(([x,y],i)=>{
 const c=i%2?'#E9C46A':'#9E2A3F';
 deco+=`<g transform="translate(${x} ${y})">`+(
  i%5==3?`<path fill="#E9C46A" d="M0-12L3-4 12-3 5 3 7 11 0 7-7 11-5 3-12-3-3-4Z"/>`:
  i%5==4?`<path d="M5 11V-5a5 5 0 0 0-10 0" fill="none" stroke="#F5F8FF" stroke-width="5"/><path d="M5 11V-5a5 5 0 0 0-10 0" fill="none" stroke="#9E2A3F" stroke-width="5" stroke-dasharray="4 4"/>`:
  `<rect x="-3" y="-13" width="6" height="5" fill="#E9C46A"/><circle r="10" fill="${c}"/><circle cx="-3" cy="-3" r="2.5" fill="#F5F8FF" opacity=".7"/>`)+'</g>';
});
$('#deco').innerHTML=deco;

// фотографии
PHOTOS.forEach(([n,text,cx,cy,s,r],i)=>{
 const b=document.createElement('button'), img=new Image();
 b.className='ph'; b.style.left=POS[i][0]/4+'%'; b.style.top=POS[i][1]/6.4+'%';
 b.setAttribute('aria-label',text);
 const w=100/s, h=w*r, fit=(v,size)=>Math.min(0,Math.max(100-size,v));
 img.src=`img/${n}.webp`; img.alt='';
 img.style.cssText=`width:${w}%;height:${h}%;left:${fit(50-cx*w,w)}%;top:${fit(50-cy*h,h)}%`;
 b.append(img); b.onclick=()=>{show(i);box.showModal()};
 tree.append(b);
});

// просмотр
const box=$('#box'), big=box.querySelector('img'), cap=box.querySelector('figcaption');
let cur=0;
function show(i){
 cur=(i+PHOTOS.length)%PHOTOS.length;
 big.src=`img/${PHOTOS[cur][0]}.webp`; big.alt=cap.textContent=PHOTOS[cur][1];
}
$('.x').onclick=()=>box.close();
$('.prev').onclick=()=>show(cur-1);
$('.next').onclick=()=>show(cur+1);
box.onclick=e=>{if(e.target===box||e.target.tagName==='FIGURE')box.close()};
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)};
let sx=null,sy=0;
box.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
box.addEventListener('touchend',e=>{
 if(sx===null)return;
 const dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(cur+(dx<0?1:-1));
});

// снег
const cv=$('#snow'), g=cv.getContext('2d'), calm=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,flakes=[],last=0;
function resize(){
 const k=Math.min(devicePixelRatio||1,2), count=innerWidth<=600?80:200;
 W=cv.clientWidth; H=cv.clientHeight; cv.width=W*k; cv.height=H*k; g.setTransform(k,0,0,k,0,0);
 if(flakes.length!==count)flakes=Array.from({length:count},()=>({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.2,v:20+Math.random()*45,p:Math.random()*7}));
}
function snow(t){
 const dt=Math.min((t-last)/1000,.05); last=t;
 g.clearRect(0,0,W,H);
 if(!calm.matches){
  g.fillStyle='#F5F8FF'; g.globalAlpha=.75; g.beginPath();
  for(const f of flakes){
   f.y+=f.v*dt; f.x+=Math.sin(t/1000+f.p)*12*dt;
   if(f.y>H+4){f.y=-4;f.x=Math.random()*W}
   g.moveTo(f.x+f.r,f.y); g.arc(f.x,f.y,f.r,0,7);
  }
  g.fill();
 }
 requestAnimationFrame(snow);
}
addEventListener('resize',resize); resize(); requestAnimationFrame(snow);

// музыка: кнопка скрывается, если файла music.mp3 нет
const btn=$('#music'), audio=new Audio();
audio.loop=true; audio.onerror=()=>btn.hidden=true; audio.src='music.mp3';
btn.onclick=()=>{
 if(audio.paused)audio.play().then(()=>btn.setAttribute('aria-pressed','true')).catch(()=>{});
 else{audio.pause();btn.setAttribute('aria-pressed','false')}
};
