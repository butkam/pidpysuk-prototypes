
// ---------- АВТОПРОГІН ДЛЯ ВІДЕО: ?demo (затримка старту в секундах: ?demo=10) ----------
if(qs.has('demo'))(async()=>{
 // намальований курсор не вмикає :hover і :active, тому дублюємо ці стилі атрибутами
 document.querySelectorAll('style').forEach(s=>{if(/:hover/.test(s.textContent))s.textContent=s.textContent.replace(/(?<!\\|\(hover):hover(?![\w-])/g,':is(:hover,[data-h])').replace(/(?<!\\):active(?![\w-])/g,':is(:active,[data-a])')});
 const hand=(p,x,y)=>[`<g fill="#0a0a0a" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p.map(d=>`<path d="${d}"/>`).join('')}</g>`,x,y];
 const fist=['M8 11v-3.5a1.5 1.5 0 0 1 3 0v2.5','M11 9.5v-3a1.5 1.5 0 0 1 3 0v3.5','M14 7.5a1.5 1.5 0 0 1 3 0v2.5'],palm='a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47';
 const CUR={
  arrow:['<path d="M4 2.5v16.2l3.9-3.7 2.5 5.8 2.7-1.2-2.5-5.7h5.5z" fill="#0a0a0a" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>',4,2.5],
  pointer:hand(['M17 11.5a1.5 1.5 0 0 1 3 0v4.5'+palm,'M14 13v-2.5a1.5 1.5 0 0 1 3 0v2.5','M11 13v-3.5a1.5 1.5 0 1 1 3 0v3.5','M8 14v-9.5a1.5 1.5 0 0 1 3 0v8.5'],9.5,3),
  grab:hand(['M17 7.5a1.5 1.5 0 0 1 3 0v8.5'+palm,'M14 13v-7.5a1.5 1.5 0 0 1 3 0v7.5','M11 13v-9.5a1.5 1.5 0 1 1 3 0v9.5','M8 14v-8.5a1.5 1.5 0 0 1 3 0v8'],12,12),
  grabbing:hand(['M17 9.5a1.5 1.5 0 0 1 3 0v4.5'+palm,...fist],12,12),
  text:['<path d="M9 3.5c1.6 0 3 .6 3 2v13c0 1.4-1.4 2-3 2M15 3.5c-1.6 0-3 .6-3 2v13c0 1.4 1.4 2 3 2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M9 3.5c1.6 0 3 .6 3 2v13c0 1.4-1.4 2-3 2M15 3.5c-1.6 0-3 .6-3 2v13c0 1.4 1.4 2 3 2" fill="none" stroke="#0a0a0a" stroke-width="1.3" stroke-linecap="round"/>',12,12]};
 const K=1.35,veil=document.createElement('div'),cur=document.createElement('div');
 veil.style.cssText='position:fixed;inset:0;z-index:998;cursor:none!important';cur.style.cssText='position:fixed;left:0;top:0;z-index:999;pointer-events:none;filter:drop-shadow(0 1px 2px #0005)';
 document.body.append(veil,cur);
 let x=innerWidth*.58,y=innerHeight*.72,kind='',over=null,down=false;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms)),at=()=>document.elementsFromPoint(x,y).find(e=>e!==veil&&!cur.contains(e))??document.body;
 const fire=(el,t,C=MouseEvent)=>el.dispatchEvent(new C(t,{bubbles:true,cancelable:true,composed:true,clientX:x,clientY:y,button:0,buttons:down?1:0,pointerId:1,isPrimary:true,pointerType:'mouse',view:window}));
 const look=()=>{const el=at();if(el!==over||!el.hasAttribute('data-h')){document.querySelectorAll('[data-h]').forEach(e=>e.removeAttribute('data-h'));for(let e=el;e&&e!==document.documentElement;e=e.parentElement)e.setAttribute('data-h','');over=el}
  const c=getComputedStyle(el).cursor,k=c==='pointer'?'pointer':c==='text'||c==='auto'&&el.matches('input')?'text':c==='grab'?(down?'grabbing':'grab'):'arrow';
  if(k!==kind){kind=k;cur.innerHTML=`<svg width="${24*K}" height="${24*K}" viewBox="0 0 24 24" style="display:block;overflow:visible">${CUR[k][0]}</svg>`}
  cur.style.transform=`translate(${x-CUR[k][1]*K}px,${y-CUR[k][2]*K}px)`;return el};
 const loop=()=>{look();requestAnimationFrame(loop)};
 const point=(t,fx=.5,fy=.5)=>{const r=t.getBoundingClientRect();return[r.left+r.width*fx,r.top+r.height*fy]};
 const move=(tx,ty,ms)=>new Promise(res=>{const sx=x,sy=y,d=Math.hypot(tx-sx,ty-sy),T=ms??Math.min(1050,380+d*.75),bend=Math.min(26,d*.06),t0=performance.now();
  const f=now=>{const p=Math.min(1,(now-t0)/T),e=p<.5?4*p*p*p:1-(-2*p+2)**3/2,o=Math.sin(e*Math.PI)*bend;x=sx+(tx-sx)*e-(ty-sy)/(d||1)*o;y=sy+(ty-sy)*e+(tx-sx)/(d||1)*o;const el=at();fire(el,'pointermove',PointerEvent);fire(el,'mousemove');p<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
 const press=async()=>{const el=at();down=true;for(let e=el;e&&e!==document.body;e=e.parentElement)e.setAttribute('data-a','');fire(el,'pointerdown',PointerEvent);const ok=fire(el,'mousedown');if(ok){const i=el.closest('input');i?i.focus({preventScroll:true}):document.activeElement?.blur?.()}return el};
 const release=el=>{down=false;document.querySelectorAll('[data-a]').forEach(e=>e.removeAttribute('data-a'));fire(at(),'pointerup',PointerEvent);fire(at(),'mouseup');el?.isConnected&&el.closest('button,a,input,[role=option]')?.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}))};
 const get=async f=>{for(let i=0;i<60;i++){const e=typeof f==='string'?document.querySelector(f):f();if(e)return e;await sleep(50)}throw Error('demo: немає елемента '+f)};
 const click=async(f,{fx,fy,before=140,after=420}={})=>{const t=await get(f);await move(...point(t,fx,fy));await sleep(before);const el=await press();await sleep(95);release(el);await sleep(after)};
 // паузи під озвучку; мітки часу лежать у window.demoMarks
 const PAUSE=(qs.get('pause')??'4600,1000,500,1700,2600,700').split(',').map(Number);
 const T0=[];window.demoMarks=T0;let t0;const mark=t=>T0.push([((performance.now()-t0)/1000).toFixed(1),t]),beat=sleep;
 loop();
 await sleep((parseFloat(qs.get('demo'))||2)*1000);
 t0=performance.now();mark('лічильник');
 await beat(700);await move(...point(await get('nav [data-active] .bg-status-pending'),.62,1),1100);await beat(PAUSE[0]);mark('Твоя черга');
 await click('[data-filter=yours]',{after:300});await move(...point(await get('#rows tr:nth-child(3) a'),.6),900);await beat(PAUSE[1]);mark('документ');
 await click('#rows a',{fx:.55,after:500});await move(...point(await get('#signers li:nth-child(1)'),.62),1000);await beat(PAUSE[4]);
 await move(...point(await get('#signers [data-me]'),.62),700);mark('Ти');await beat(PAUSE[2]);mark('далі Тарас');
 await move(...point(await get('#sign'),.72),700);await beat(PAUSE[5]);await move(...point(await get('#signers li:nth-child(3)'),.62),800);await beat(PAUSE[3]);
 mark('Кінець');document.documentElement.dataset.demo='done';
})();
