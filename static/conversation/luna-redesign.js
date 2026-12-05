/* Luna AI — rediseño v29. Se carga DESPUÉS del script principal; no cambia su lógica. */
(function(){
 const $=s=>document.querySelector(s),app=$('#app'),stage=$('#stage');
 if(!app||!stage||app.dataset.redesign)return;app.dataset.redesign='1';

 /* 1. Panel de chat independiente: conversación + caja de escritura fija abajo. */
 const log=$('#log'),form=$('#f'),music=$('#music-tools');
 const panel=document.createElement('section');panel.id='chatpanel';panel.setAttribute('aria-label','Conversación');
 const head=document.createElement('div');head.className='cp-head';head.textContent='Conversación';
 const foot=document.createElement('div');foot.className='cp-foot';
 panel.append(head,log,foot);stage.append(panel);
 foot.append(form);if(music)foot.append(music);   // se mueven los nodos: sus manejadores se conservan
 const rt=$('#rhythm-tools');if(rt)foot.append(rt);
 form.querySelector('input').placeholder='Escribe tu mensaje…';

 /* 2. Columna de escena: personaje y controles de la izquierda, sin solaparse con el chat. */
 const col=document.createElement('div');col.id='scenecol';
 for(const id of ['chars','av','empty','poses','wardrobe','holo'])if($('#'+id))col.append($('#'+id));
 stage.prepend(col);

 /* 3. Un solo diseño de núcleo: se retira el selector de estilos. */
 const cs=$('#core-style');if(cs)cs.remove();

 /* 4. Reloj de la historia visible en la cabecera; abre Opciones de escena para avanzarlo. */
 const chip=document.createElement('button');chip.type='button';chip.id='clock-chip';chip.title='Hora de la historia · clic para avanzarla';
 chip.innerHTML='◷ <b id="clock-val">--:--</b>';
 const hr=document.querySelector('header .hr');hr&&hr.insertBefore(chip,hr.firstChild);
 chip.onclick=e=>{e.stopPropagation();const d=$('#scene-tools');if(d){d.open=true;d.scrollIntoView({block:'nearest'});$('#story-minutes')?.focus();}};
 /* Las Opciones de escena (hora, modo, etc.) siguen en .composer-top; se muestran como ventana propia. */
 const comp=document.querySelector('.composer-top');
 if(comp){const o=document.createElement('div');o.id='scene-dock';o.style.cssText='position:absolute;right:20px;top:64px;z-index:20';
  o.append(comp);comp.style.cssText='display:block;margin:0';const hint=comp.querySelector('.composer-hint');if(hint)hint.style.display='none';
  const sc=$('#scene-controls');if(sc){sc.style.bottom='auto';sc.style.top='calc(100% + 8px)';}
  app.append(o);}
 setInterval(()=>{const n=$('#narrative-note'),v=$('#clock-val');if(n&&v){const m=n.textContent.match(/Hora de la historia:\s*(\d{1,2}:\d{2}(?:\s*[ap]\.?\s?m\.?)?)/i);if(m)v.textContent=m[1].trim();}},1000);

 /* 5. Holograma: el deslizador actualiza --h en #app (lo usa el CSS para la opacidad). */
 const hs=$('#hr');if(hs){const apply=()=>app.style.setProperty('--h',(hs.value/100).toFixed(2));hs.addEventListener('input',apply);apply();}

 /* 6. Núcleo: filamentos dorados/verdes + anillos analíticos concéntricos. */
 const rnd=(()=>{let s=20261204;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296})();
 const FIL=Array.from({length:90},(_,i)=>({a:rnd()*6.283,r0:.10+rnd()*.25,r1:.45+rnd()*.5,turns:.6+rnd()*1.4,dir:rnd()<.5?-1:1,sp:.015+rnd()*.05,gold:rnd()<.72,w:.5+rnd()*1.2,al:.25+rnd()*.5}));
 const RINGS=Array.from({length:26},(_,i)=>{const n=8+Math.floor(rnd()*22);return{r:.13+i*.033,w:1.2+rnd()*3.2,dir:i%2?-1:1,sp:.018+rnd()*.05,segs:Array.from({length:n},()=>({a:rnd()*6.283,l:.08+rnd()*.38,g:rnd()<.38,al:.25+rnd()*.6}))}});
 const GOLD='224,184,74',GOLD2='255,226,150',GREEN='61,220,132';
 let env=0;
 window.drawCleanCore=function(t){
  /* La envolvente solo responde al estado de Luna (hablando/pensando), NUNCA a la voz del usuario. */
  const tgt=state==='speaking'?.55+.35*Math.abs(Math.sin(t*7.3)*Math.sin(t*2.9)):state==='thinking'?.3+.1*Math.sin(t*4):0;
  env+=(tgt-env)*.08;
  let cx=W*.5;const cp=document.querySelector('#chatpanel');if(cp&&app.dataset.mode==='core'&&!app.classList.contains('interface-clean')&&cp.offsetParent)cx=(W-cp.offsetWidth-24)/2;const cy=H*.5,R=Math.min(cx*.94,H*.44)*(1+env*.02);
  const ctx=g;ctx.save();ctx.translate(cx,cy);
  let gl=ctx.createRadialGradient(0,0,0,0,0,R*1.15);gl.addColorStop(0,'rgba('+GOLD+','+(.20+env*.2)+')');gl.addColorStop(.25,'rgba('+GOLD+',.06)');gl.addColorStop(.7,'rgba('+GREEN+',.03)');gl.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,0,R*1.15,0,6.283);ctx.fill();
  ctx.globalCompositeOperation='lighter';ctx.lineCap='butt';
  /* anillos analíticos */
  for(const rg of RINGS){const rad=R*rg.r,ph=t*rg.sp*rg.dir;ctx.lineWidth=rg.w*(R/380);
   ctx.beginPath();ctx.arc(0,0,rad,0,6.283);ctx.strokeStyle='rgba('+GOLD+',.07)';ctx.lineWidth=.7;ctx.stroke();
   ctx.lineWidth=rg.w*(R/380)+.5;
   for(const s of rg.segs){ctx.beginPath();ctx.arc(0,0,rad,s.a+ph,s.a+ph+s.l);ctx.strokeStyle='rgba('+(s.g?GREEN:GOLD2)+','+(s.al*(.8+env*.4))+')';ctx.stroke();}}
  /* marcas del borde */
  const ro=R*.98;
  for(let i=0;i<120;i++){const a=i*6.283/120+t*.01,mj=i%10===0;ctx.beginPath();ctx.moveTo(Math.cos(a)*ro,Math.sin(a)*ro);ctx.lineTo(Math.cos(a)*(ro+(mj?11:4)),Math.sin(a)*(ro+(mj?11:4)));ctx.strokeStyle='rgba('+GOLD+','+(mj?.7:.25)+')';ctx.lineWidth=mj?1.3:.7;ctx.stroke();}
  /* retícula en cruz fina */
  ctx.strokeStyle='rgba('+GOLD2+',.18)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-R,0);ctx.lineTo(R,0);ctx.moveTo(0,-R);ctx.lineTo(0,R);ctx.stroke();
  /* filamentos en espiral */
  for(const f of FIL){const base=f.a+t*f.sp*f.dir,steps=26;ctx.beginPath();
   for(let k=0;k<=steps;k++){const u=k/steps,ang=base+f.dir*u*f.turns*3.1416,rr=R*(f.r0+(f.r1-f.r0)*u)*(1+.05*Math.sin(t*.6+f.a*3+u*5));const x=Math.cos(ang)*rr,y=Math.sin(ang)*rr*.96;k?ctx.lineTo(x,y):ctx.moveTo(x,y);}
   ctx.strokeStyle='rgba('+(f.gold?GOLD2:GREEN)+','+(f.al*(.85+env*.3))+')';ctx.lineWidth=f.w;ctx.stroke();}
  /* centro */
  const cr=R*.075*(1+env*.2);
  ctx.beginPath();ctx.arc(0,0,cr*2.3,0,6.283);ctx.strokeStyle='rgba('+GOLD+',.55)';ctx.lineWidth=1.2;ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,cr*1.5,t*.4,t*.4+4.6);ctx.strokeStyle='rgba('+GOLD2+',.9)';ctx.lineWidth=2;ctx.stroke();
  gl=ctx.createRadialGradient(0,0,0,0,0,cr*1.6);gl.addColorStop(0,'rgba(255,248,225,.95)');gl.addColorStop(.4,'rgba('+GOLD2+',.6)');gl.addColorStop(1,'rgba('+GOLD+',0)');
  ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,0,cr*1.6,0,6.283);ctx.fill();
  ctx.restore();ctx.globalCompositeOperation='source-over';
 };
 /* El núcleo siempre usa el diseño nuevo, también si localStorage guardó el estilo antiguo. */
 app.dataset.coreStyle='analytic';
})();
