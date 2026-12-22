const ROLE={OWNER:'Власник',DIRECTOR:'Директор',ACCOUNTANT:'Бухгалтер'};
let seq=0;
const slot=place=>({kind:'PLACE',key:'place-'+(++seq),place});
const nameOf=tin=>{const m=TEAM.find(t=>t.tin===tin);return m?m.last+' '+m.first:PARTNERS.find(p=>p.tin===tin)?.name??null};
const person=tin=>({kind:'PERSON',key:'tin-'+tin,tin,name:nameOf(tin)});
const company=(edrpou,name,own)=>({kind:'COMPANY',key:'edrpou-'+edrpou,edrpou,name,own});
const pad=t=>String(t).padStart(10,'0');
const PRESETS=[
 ['Директор','Людину обереш одразу або під час надсилання',P('Директор','DIRECTOR')],
 ['Бухгалтер','Людину обереш одразу або під час надсилання',P('Бухгалтер','ACCOUNTANT')],
 ['Власник','Той, хто власник компанії на момент надсилання',P('Власник','OWNER')],
 ['Будь-хто','Наприклад, підписант контрагента. Обереш одразу або під час надсилання',P('Підписант',null)],
 ['Усі директори','Кожен, хто директор на момент надсилання',P('Усі директори','DIRECTOR','ALL')],
 ['Усі бухгалтери','Кожен, хто бухгалтер на момент надсилання',P('Усі бухгалтери','ACCOUNTANT','ALL')],
 ['Усі співробітники','Уся команда на момент надсилання',P('Усі співробітники',null,'ALL')],
];
const members=role=>TEAM.filter(m=>!role||m.role===role);
const defPlace=o=>{if(o.kind==='COMPANY')return P(o.name||'ЄДРПОУ '+o.edrpou,null,'COMPANY');const m=TEAM.find(t=>t.tin===o.tin);return m?P(ROLE[m.role],m.role):P('Підписант',null)};
const match=(q,...f)=>{const hay=f.filter(Boolean).join(' ').toLowerCase();return q.trim().toLowerCase().split(/\s+/).every(w=>hay.includes(w))};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plural=(n,a,b,c)=>{const r=new Intl.PluralRules('uk-UA').select(n);return n+' '+(r==='one'?a:r==='few'?b:c)};

// ---------- ІКОНКИ (Tabler) ----------
const I={
 plus:'<path d="M12 5l0 14"/><path d="M5 12l14 0"/>',back:'<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>',
 search:'<path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/>',down:'<path d="M6 9l6 6l6 -6"/>',
 route:'<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z"/><path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5"/>',
 split:'<path d="M21 17h-8l-3.5 -5h-6.5"/><path d="M21 7h-8l-3.495 5"/><path d="M18 10l3 -3l-3 -3"/><path d="M18 20l3 -3l-3 -3"/>',
 nums:'<path d="M11 6h9"/><path d="M11 12h9"/><path d="M12 18h8"/><path d="M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4"/><path d="M6 10v-6l-2 2"/>',
 clear:'<path d="M5 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4c.948 0 1.818 .33 2.504 .88"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M16 19h6"/>',
 grip:[5,12,19].flatMap(y=>[9,15].map(x=>`<path d="M${x} ${y}m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>`)).join(''),
 ask:'<path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h3.5"/><path d="M19 22v.01"/><path d="M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483"/>',
 users:'<path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/>',
 pencil:'<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>',
 trash:'<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
 dots:[5,12,19].map(x=>`<path d="M${x} 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/>`).join(''),
 file:'<path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 9l1 0"/><path d="M9 13l6 0"/><path d="M9 17l6 0"/>',
 archive:'<path d="M3 4m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-10"/><path d="M10 12l4 0"/>',
 gear:'<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
 info:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 9h.01"/><path d="M11 12h1v4h1"/>',
 list:'<path d="M9 6l11 0"/><path d="M9 12l11 0"/><path d="M9 18l11 0"/><path d="M5 6l0 .01"/><path d="M5 12l0 .01"/><path d="M5 18l0 .01"/>',
 left:'<path d="M15 6l-6 6l6 6"/>',right:'<path d="M9 6l6 6l-6 6"/>',x:'<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>'};
const ic=(n,c='',w=2)=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" class="${c}" aria-hidden="true">${I[n]}</svg>`;

// ---------- КЛАСИ З ПРОДУ ----------
const B0='inline-flex shrink-0 items-center justify-center rounded-full border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/30 active:shadow-inset-pressed [&_svg]:pointer-events-none [&_svg]:shrink-0 ';
const BO='border-edge border-b-3 bg-background text-foreground hover:bg-secondary active:border-b active:bg-surface-pressed active:pt-0.5 aria-expanded:border-b aria-expanded:bg-surface-pressed aria-expanded:pt-0.5 aria-expanded:shadow-inset-pressed ';
const BB='border-brand-edge border-b-3 bg-brand text-brand-foreground hover:bg-[color-mix(in_oklch,var(--brand),var(--foreground)_4%)] active:border-b active:bg-[color-mix(in_oklch,var(--brand),var(--foreground)_8%)] active:pt-0.5 ';
const BG='border-transparent text-foreground hover:bg-secondary active:bg-surface-pressed aria-expanded:bg-surface-pressed aria-expanded:shadow-inset-pressed ';
const SZ="h-9 gap-1.5 px-4 [&_svg:not([class*='size-'])]:size-4 ";
const INP='h-9 w-full min-w-0 rounded-full border border-border bg-background px-4 py-1 text-sm shadow-inset-input transition-[color,box-shadow,background-color] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 ';
const POP='rounded-md bg-popover text-sm text-popover-foreground shadow-elevation-2 ring-1 ring-border outline-hidden duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 fill-mode-forwards ';
const LOGO=`<svg class="size-9 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x=".5" y=".5" width="35" height="35" rx="9.5" fill="#E7FF6F" stroke="#D5F05E"/><g transform="translate(3.037 3.011) scale(.6234)">{{MARK}}</g></svg>`;

const initials=n=>{const [l,f]=(n||'').split(' ');return ((f?.[0]??'')+(l?.[0]??'')).toUpperCase()||'ІПН'};
const coInit=n=>{const s=(n.match(/«(.+?)»/)?.[1]??n).split(/\s+/);return s.slice(0,2).map(w=>w[0]).join('').toUpperCase()};
const AV=(txt,size='size-9',ring='',style='')=>`<span style="${style}" class="relative flex shrink-0 rounded-full select-none bg-background ${size} ${ring?'':'after:absolute after:inset-0 after:rounded-full after:border after:border-border'}">${ring==='ok'?'<span class="pointer-events-none absolute inset-0 z-10 rounded-full border-[1.5px] border-status-signed-ring"></span>':ring?'<span class="pointer-events-none absolute inset-0 z-10 rounded-full border-[1.5px] border-dashed border-muted-foreground/40"></span>':''}<span class="flex size-full items-center justify-center rounded-full bg-background text-muted-foreground ${txt.length>2?'text-xs':'text-sm'}">${txt}</span></span>`;
const COAV=(n,size='size-9',style='')=>`<span style="${style}" class="relative flex shrink-0 items-center justify-center rounded-md border border-border bg-background text-sm text-muted-foreground select-none ${size}">${n?coInit(n):'•'}</span>`;
const QAV=(place,size='size-9')=>`<span class="flex ${size} shrink-0 items-center justify-center rounded-full border border-dashed border-muted-foreground/40 bg-background text-muted-foreground">${ic(place.mode==='ALL'?'users':'ask','size-1/2')}</span>`;
const avatar=(o,size)=>o.kind==='PLACE'?QAV(o.place,size):o.kind==='COMPANY'?COAV(o.name,size):AV(initials(o.name),size);

// ---------- СТАН ----------
const qs=new URLSearchParams(location.search);
let routes,form,docFilter,docQuery;
const reset=(empty=qs.has('empty'))=>{routes=empty?[]:ROUTES();docFilter='all';docQuery='';form=null};
const $=s=>document.querySelector(s);
const go=h=>{location.hash=h};

// ---------- ОБОЛОНКА ----------
const nav=(icon,label,extra,active)=>`<li class="relative"><button type="button" ${active?'data-active="" aria-current="page" data-go="#/"':''} class="flex h-9 w-full cursor-pointer items-center gap-2 overflow-hidden rounded-nav px-4 py-2 text-left text-sm ring-sidebar-ring outline-hidden focus-visible:ring-2 active:bg-secondary data-active:bg-secondary data-active:text-primary hover:bg-sidebar-accent [&_svg]:size-4 [&_svg]:shrink-0">${ic(icon,'',1.5)}<span class="min-w-0 flex-1 truncate">${label}</span>${extra}</button></li>`;
const cnt=n=>`<span class="shrink-0 text-2xs font-medium text-foreground">${n}</span>`;
const sep='<li aria-hidden="true" class="px-4 py-1.5"><div class="h-px bg-border"></div></li>';
const shell=main=>{const y=DOCS.filter(d=>d[1]==='YOURS').length;return `<aside class="w-72 shrink-0 text-sidebar-foreground"><div class="fixed inset-y-0 left-0 z-10 flex h-svh w-72 p-2"><div class="flex size-full flex-col gap-4 rounded-xl border border-sidebar-border bg-sidebar p-2 shadow-elevation-2">
<div class="flex flex-col gap-2"><button type="button" class="flex w-full items-center gap-2 rounded-[12px] py-2.5 pr-2.5 pl-3 text-left outline-hidden hover:bg-surface-hover">${LOGO}<span class="flex min-w-0 flex-1 flex-col"><span class="truncate text-xs text-muted-foreground">Юридична особа</span><span class="truncate text-sm font-medium">${COMPANY.name}</span></span><span class="flex size-6 shrink-0 items-center justify-center">${ic('down','size-4 text-muted-foreground',1.5)}</span></button></div>
<nav class="flex min-h-0 flex-1 flex-col"><ul class="flex w-full flex-col gap-0.5">${nav('file','Документи',`<span class="shrink-0 rounded-full bg-status-pending px-2 py-1 text-2xs font-medium text-status-pending-foreground">${y} на підпис</span>`+cnt(DOCS.length),1)}${nav('archive','Архів',cnt(149))}${sep}${nav('users','Контрагенти',cnt(24))}${sep}${nav('gear','Налаштування','')}</ul></nav>
<div><button type="button" class="flex h-14 w-full items-center gap-1.5 rounded-lg pr-1.5 pl-3 text-left outline-hidden hover:bg-surface-hover"><span class="relative flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-background text-2xs text-muted-foreground">АП</span><span class="min-w-0 truncate text-sm font-medium">Антон Поляков</span>${ic('down','size-4 shrink-0 text-muted-foreground',1.5)}</button></div>
</div></div></aside><main class="relative flex w-full min-w-0 flex-1 flex-col bg-page">${main}</main>`};
const page=(title,back,actions,body)=>`<div class="flex min-h-svh flex-col"><div class="flex w-full flex-1 flex-col gap-6 px-6 py-6"><div class="flex min-h-9 shrink-0 items-center justify-between gap-4"><div class="flex min-w-0 items-center gap-3"><button type="button" aria-label="Назад" data-go="${back}" class="${B0+BO}size-9 [&_svg]:size-4">${ic('back')}</button><h1 class="mb-0 truncate text-3xl font-bold tracking-[-0.75px]">${esc(title)}</h1></div>${actions}</div>${body}</div></div>`;

// ---------- ДОКУМЕНТИ ----------
const ST={YOURS:['Твоя черга','bg-status-pending text-status-pending-foreground'],SIGNED:['Підписано','bg-status-signed text-status-signed-foreground'],WAITING:['Чекає на інших','bg-status-queued text-status-queued-foreground']};
const F={all:()=>true,yours:d=>d[1]==='YOURS',in:d=>d[5]==='in',out:d=>d[5]==='out'};
const TH='h-10 px-3 text-left align-middle text-xs font-normal whitespace-nowrap text-muted-foreground border-b border-border ';
const TD='p-3 align-middle whitespace-nowrap border-b border-border group-last:border-b-0 ';
const CB='<span class="flex size-4 rounded-sm border border-border bg-background"></span>';
const docRows=()=>{const l=DOCS.filter(F[docFilter]).filter(d=>match(docQuery,d[0]));
 return {n:l.length,html:l.map(d=>{const s=d[2].split(' ');const vis=s.length>4?s.slice(0,3):s;return `<tr class="group h-[57px] cursor-pointer transition-colors hover:bg-secondary/60"><td class="${TD}p-0!"><div class="flex w-10 items-center justify-center">${CB}</div></td><td class="${TD}max-w-[360px]"><div class="truncate text-sm font-medium">${d[0]}</div></td><td class="${TD}"><span class="inline-flex h-5 items-center rounded-full px-3 py-0.5 text-xs ${ST[d[1]][1]}">${ST[d[1]][0]}</span></td><td class="${TD}"><span class="isolate flex items-center">${vis.map((x,i)=>AV(x.replace('*',''),'size-9'+(i?' -ml-2':''),x.endsWith('*')?'ok':'wait',`z-index:${9-i}`)).join('')}${s.length>4?`<span class="ml-1 text-xs text-muted-foreground">+${s.length-3}</span>`:''}</span></td><td class="${TD}text-sm text-muted-foreground tabular-nums">${d[3]}</td><td class="${TD}text-sm text-muted-foreground tabular-nums">${d[4]}</td><td class="${TD}pr-4 text-right"><button type="button" aria-label="Дії з документом" class="${B0+BG}size-8 [&_svg]:size-4">${ic('dots')}</button></td></tr>`}).join('')}};
const inf=t=>`<span class="inline-flex items-center gap-1">${t}${ic('info','size-3.5')}</span>`;
const docsPage=()=>{const r=docRows();const n=k=>DOCS.filter(F[k]).length;
 return `<div class="flex h-svh min-h-0 flex-col"><div class="flex min-h-0 w-full flex-1 flex-col gap-6 px-6 pt-6"><div class="flex min-h-9 shrink-0 items-center justify-between gap-4 pl-3"><h1 class="mb-0 truncate text-3xl font-bold tracking-[-0.75px]">Документи</h1><div class="flex shrink-0 items-center gap-3"><div class="relative w-[230px]">${ic('search','pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground')}<input id="docq" value="${esc(docQuery)}" placeholder="Назва документа" aria-label="Назва документа" autocomplete="off" class="${INP}pl-10!"></div><button type="button" data-go="#/routes" class="${B0+BO+SZ}">${ic('route')}Маршрути</button><button type="button" class="${B0+BB+SZ}">${ic('plus')}Додати документ</button></div></div>
<div><div role="tablist" class="inline-flex h-9 w-fit items-center gap-0.5 rounded-full bg-surface-pressed p-0.5">${[['all','Усі'],['yours','Твоя черга'],['in','Вхідні'],['out','Вихідні']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${docFilter===k}" data-filter="${k}" class="inline-flex h-8 cursor-pointer items-center rounded-full px-4 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors hover:text-foreground aria-selected:bg-background aria-selected:text-foreground aria-selected:shadow-elevation-1">${l} ${n(k)}</button>`).join('')}</div></div>
<div class="-mr-6 -ml-8 min-h-0 flex-1 overflow-auto overscroll-none"><table class="w-full border-separate border-spacing-0 text-sm"><thead class="sticky top-0 z-20 bg-page"><tr><th class="border-b border-border p-0"><div class="w-8"></div></th><th class="${TH}w-10 p-0!"><div class="flex h-10 w-10 items-center justify-center">${CB}</div></th><th class="${TH}min-w-[250px]">Назва</th><th class="${TH}min-w-[144px]">Статус</th><th class="${TH}min-w-[150px]">Підписанти</th><th class="${TH}min-w-[120px]">${inf('Підписано')}</th><th class="${TH}min-w-[145px]">${inf('Додано')}</th><th class="${TH}w-full pr-10"></th></tr></thead><tbody id="rows">${r.html.replaceAll('<tr class="group','<tr class="group [&>td:last-child]:pr-10 ').replaceAll(`<td class="${TD}p-0!">`,`<td class="p-0"></td><td class="${TD}p-0!">`)}</tbody></table></div></div>
<div class="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-page px-6 pt-3.5 pb-4"><div class="flex items-center gap-3"><button type="button" class="flex h-9 items-center gap-2 rounded-full border border-b-3 border-edge bg-background px-3 text-sm">${ic('list','size-3.5')}50${ic('down','size-4 text-muted-foreground')}</button><div class="flex h-9 items-center gap-1 rounded-full border border-b-3 border-edge bg-background px-1"><span class="flex size-7 items-center justify-center opacity-30">${ic('left','size-4')}</span><div class="flex gap-1 px-2 text-sm font-medium tabular-nums"><span>1</span><span class="text-muted-foreground">/</span><span class="text-muted-foreground">1</span></div><span class="flex size-7 items-center justify-center opacity-30">${ic('right','size-4')}</span></div></div><p id="shown" class="text-xs text-muted-foreground tabular-nums">Показано ${r.n?1:0}–${r.n} з ${r.n}</p></div></div>`};

// ---------- СПИСОК МАРШРУТІВ ----------
const summary=r=>r.stages.map(s=>s.map(o=>(o.place??defPlace(o)).label).join(', ')).join(' → ');
const TDT=TD.replace('align-middle','align-top');
const routeRow=r=>{const all=r.stages.flat(),v=all.length>4?all.slice(0,3):all;return `<tr data-go="#/routes/${r.id}" class="group h-[57px] cursor-pointer transition-colors hover:bg-secondary/60"><td class="p-0"></td><td class="${TDT}max-w-[360px]"><a href="#/routes/${r.id}" class="block truncate rounded-sm text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/30">${esc(r.name)}</a></td><td class="${TDT}max-w-[560px]"><div class="truncate text-sm">${esc(summary(r))}</div><div class="text-xs text-muted-foreground">${plural(r.stages.length,'крок','кроки','кроків')}</div></td><td class="${TDT}"><div class="isolate flex items-center">${v.map((o,i)=>`<span style="z-index:${v.length-i+1}" class="relative size-9 bg-page ${o.kind==='COMPANY'?'rounded-md':'rounded-full'} ${i?'-ml-2':''}">${avatar(o,'size-9')}</span>`).join('')}${all.length>v.length?`<span class="ml-1 text-xs text-muted-foreground">+${all.length-v.length}</span>`:''}</div></td><td class="${TDT}pr-10 text-right"><button type="button" aria-label="Дії з маршрутом" aria-haspopup="menu" aria-expanded="false" data-menu="${r.id}" class="${B0+BG}-mt-1.5 size-8 [&_svg]:size-4">${ic('dots')}</button></td></tr>`};
const newBtn=`<button type="button" data-go="#/routes/new" class="${B0+BB+SZ}">${ic('plus')}Новий маршрут</button>`;
const routesPage=()=>page('Маршрути підписання','#/',routes.length?`<div class="flex shrink-0 items-center gap-3">${newBtn}</div>`:'',routes.length?
`<p class="-mt-4 max-w-[444px] pl-3 text-sm text-pretty text-muted-foreground">Хто і в якій черзі підписує типові документи. Обираєш маршрут, коли додаєш документ, і підписанти підставляються самі</p><div class="-mr-6 -ml-8 overflow-x-auto"><table class="w-full border-separate border-spacing-0 text-sm"><thead><tr><th class="border-b border-border p-0"><div class="w-8"></div></th><th class="${TH}min-w-[250px]">Назва</th><th class="${TH}min-w-[250px]">Порядок підписання</th><th class="${TH}min-w-[170px]">Підписанти</th><th class="${TH}w-full pr-10"></th></tr></thead><tbody>${routes.map(routeRow).join('')}</tbody></table></div>`:
`<div class="flex flex-1 flex-col items-center justify-center gap-4 pb-24 text-center"><div class="flex max-w-md flex-col gap-1"><p class="text-lg font-semibold">Маршрутів ще немає</p><p class="text-sm text-muted-foreground">Маршрут — це збережений список: хто і в якій черзі підписує. Створи його тут або збережи список підписантів, коли додаєш документ</p></div>${newBtn}</div>`);

// ---------- ФОРМА ----------
const TOOL='inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground disabled:cursor-default disabled:opacity-50 disabled:hover:text-muted-foreground [&_svg]:size-3.5';
const formPage=title=>page(title,'#/routes','',`<form novalidate id="form" class="flex w-full max-w-3xl flex-col gap-6 rounded-2xl border border-border bg-background p-6">
<div id="fname" class="group/field flex w-full flex-col gap-3 data-[invalid=true]:text-destructive"><label for="route-name" class="flex w-fit text-sm leading-snug font-medium select-none">Назва</label><input id="route-name" maxlength="100" autocomplete="off" placeholder="Наприклад, Договори з постачальниками" value="${esc(form.name)}" class="${INP}"><div id="ename" role="alert" class="text-sm text-destructive" hidden></div></div>
<div aria-hidden="true" class="wave h-1 w-full bg-repeat-x"></div>
<div class="flex flex-col gap-2"><div class="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 pr-1 pl-3.5"><p class="text-sm font-medium">Підписанти</p><div class="flex items-center gap-4"><button type="button" id="tpar" class="${TOOL}">${ic('split')}Усі одночасно</button><button type="button" id="tseq" class="${TOOL}">${ic('nums')}Усі по черзі</button><button type="button" id="tclr" class="${TOOL}">${ic('clear')}Очистити список</button></div></div>
<div id="combo" class="relative">${ic('search','pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground')}<input id="add" type="text" role="combobox" aria-expanded="false" aria-label="Додати підписанта" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Роль, ім’я, назва, РНОКПП або ЄДРПОУ" class="${INP}pr-4 pl-10!"></div>
<div id="hint"></div><div><div id="stages" class="flex flex-col gap-4 pl-3.5 empty:hidden"></div><p id="foot" class="mt-4 pl-3.5 text-xs text-muted-foreground" hidden>Кроки йдуть по черзі. Хто в одному кроці - підписує одночасно.</p></div></div>
<div class="pt-4"><button type="submit" class="${B0+BB+SZ}">Зберегти маршрут</button></div></form>`);

const placeHint=p=>{if(p.mode==='ALL')return `${p.role?`Усі з роллю «${ROLE[p.role]}»`:'Уся команда'} на момент надсилання · зараз ${members(p.role).length}`;
 if(!p.role)return 'Будь-хто · обереш під час надсилання';const n=members(p.role).map(m=>m.last+' '+m.first);
 return n.length===1?`Підставиться ${n[0]} · можна змінити під час надсилання`:n.length?`Обереш під час надсилання · зараз: ${n.join(', ')}`:'Обереш під час надсилання · зараз нікого з цією роллю'};
const sub=o=>o.kind==='PLACE'?placeHint(o.place):o.kind==='COMPANY'?[o.holder?nameOf(o.holder)??'РНОКПП '+pad(o.holder):o.place?.role?placeHint(o.place):o.own&&o.name,'ЄДРПОУ '+o.edrpou].filter(Boolean).join(' · '):o.name??'РНОКПП '+pad(o.tin);
const label=o=>(o.place??defPlace(o)).label;
const pickerBtn=o=>{let t,vis;if(o.kind==='COMPANY'){if(o.edrpou!==COMPANY.code)return '';const set=o.holder||o.place?.role;t=set?'Змінити':'Вказати підписанта';vis=!set}else{if((o.place??{}).mode!=='PEOPLE')return '';vis=o.kind==='PLACE';t=vis?'Обрати':'Змінити'}
 return `<button type="button" aria-haspopup="dialog" aria-expanded="${pop?.key===o.key}" data-pick="${o.key}" class="${B0.replace('text-sm','text-xs')+BO}relative mr-1 h-6 gap-1 px-2.5 [&_svg]:size-3 ${vis?'':'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100'}">${t}${ic('down')}</button>`};
const rowInner=(o,cls,drag)=>`<div class="relative flex items-center gap-0.5 overflow-hidden rounded-l-full px-1 ${cls}"><button type="button" tabindex="-1" aria-label="Перетягнути" data-grip="${o.key}" class="relative flex size-3 shrink-0 cursor-grab touch-none items-center justify-center text-muted-foreground transition-opacity before:absolute before:-inset-2 before:content-[''] group-hover/row:opacity-100 active:cursor-grabbing ${drag?'':'opacity-0'}">${ic('grip','size-3')}</button><div class="relative flex min-w-0 flex-1 items-center gap-3 py-1">${avatar(o)}<div class="flex min-w-0 flex-1 flex-col">${form.rename===o.key&&!drag?`<input id="rename" maxlength="60" aria-label="Назва" value="${esc(label(o))}" class="h-6 w-full min-w-0 rounded-md border border-border bg-background px-2 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30">`:`<span class="flex min-w-0 items-center gap-1.5"><span class="truncate text-sm font-medium">${esc(label(o))}</span><button type="button" aria-label="Змінити назву" data-rename="${o.key}" class="relative flex size-4 shrink-0 cursor-pointer items-center justify-center text-muted-foreground opacity-0 transition-opacity group-hover/row:opacity-100 hover:text-foreground focus-visible:opacity-100">${ic('pencil','size-3.5')}</button></span>`}<span class="truncate text-xs text-muted-foreground tabular-nums">${esc(sub(o))}</span></div></div>${pickerBtn(o)}<button type="button" aria-label="Прибрати: ${esc(label(o))}" data-remove="${o.key}" class="relative shrink-0 cursor-pointer px-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">Прибрати</button></div>`;
const row=o=>`<div data-flip="${o.key}" class="group/row relative scroll-my-6 before:pointer-events-none before:absolute before:inset-0 before:rounded-l-full before:bg-linear-to-r before:from-highlight before:via-highlight before:via-55% before:to-transparent ${form.fresh===o.key?'before:opacity-100':'before:opacity-0'} before:transition-opacity before:duration-1000 ${drag?.key===o.key?'opacity-30':''}">${rowInner(o,'before:absolute before:inset-0 before:rounded-l-full before:bg-linear-to-r before:from-secondary before:via-secondary before:via-55% before:to-transparent before:opacity-0 before:transition-opacity group-hover/row:before:opacity-100')}</div>`;
const stageHtml=(s,i)=>`<div data-stage="${s.id}" class="relative flex items-start gap-1 rounded-lg transition-colors duration-200 ${drag?.join===s.id?'bg-secondary':''}"><div data-flip="wire-${s.id}" class="relative w-6 shrink-0 self-stretch">${s.signers.length>1?'<span aria-hidden="true" class="absolute inset-y-5.5 left-[9px] w-7 rounded-l-md border border-r-0 border-border"></span>':''}<span class="absolute top-1/2 left-0 z-10 flex size-[18px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-background bg-status-pending text-2xs font-medium text-status-pending-foreground">${i+1}</span></div><div class="relative flex min-w-0 flex-1 flex-col gap-1">${s.signers.map(row).join('')}</div></div>`;

let stageSeq=0,pop=null,drag=null,flip=new Map();
const stage=signers=>({id:'s'+(++stageSeq),signers});
const flat=()=>form.stages.flatMap(s=>s.signers);
const without=(st,key)=>st.map(s=>({...s,signers:s.signers.filter(o=>o.key!==key)}));
const tidy=st=>st.filter(s=>s.signers.length);
const setStages=s=>{form.stages=s;drawStages()};
const drawStages=()=>{const box=$('#stages');if(!box)return;
 const view=drag?.stages??form.stages;box.innerHTML=view.map(stageHtml).join('');
 // плавне переставляння рядків, як на проді
 const b=box.getBoundingClientRect(),next=new Map();
 box.querySelectorAll('[data-flip]').forEach(e=>{const r=e.getBoundingClientRect(),k=e.dataset.flip,p={x:r.left-b.left,y:r.top-b.top},c=flip.get(k);next.set(k,p);if(c&&(Math.abs(c.x-p.x)>=1||Math.abs(c.y-p.y)>=1))e.animate([{transform:`translate(${c.x-p.x}px,${c.y-p.y}px)`},{transform:'none'}],{duration:200,easing:'cubic-bezier(.2,0,0,1)'})});flip=next;
 const n=flat().length;$('#tpar').disabled=n<2||form.stages.length===1;$('#tseq').disabled=n<2||form.stages.every(s=>s.signers.length===1);$('#tclr').disabled=!n;
 $('#foot').hidden=view.length<2;drawErrors();
 const rn=$('#rename');if(rn&&document.activeElement!==rn){rn.focus();rn.select()}};
const drawErrors=()=>{const e=form.tried?{name:!form.name.trim()&&'Назва маршруту обов’язкова',stages:!form.stages.length&&'Додай хоча б одну роль, людину або компанію'}:{};
 $('#fname').dataset.invalid=!!e.name;$('#route-name').setAttribute('aria-invalid',!!e.name);$('#ename').hidden=!e.name;$('#ename').textContent=e.name||'';
 $('#add').setAttribute('aria-invalid',!!e.stages);
 $('#hint').innerHTML=e.stages?`<div role="alert" class="text-sm text-destructive">${e.stages}</div>`:'<p class="pl-3.5 text-xs text-muted-foreground">Додай ролі, людей або компанії і розстав по кроках. Людину під роль обереш одразу або коли додаватимеш документ</p>';return e};
let freshT;
const add=o=>{if(o.kind!=='PLACE'&&!o.place)o={...o,place:defPlace(o)};if(flat().some(x=>x.key===o.key))return;form.fresh=o.key;setStages([...form.stages,stage([o])]);
 document.querySelector(`[data-flip="${o.key}"]`)?.scrollIntoView({block:'nearest'});clearTimeout(freshT);freshT=setTimeout(()=>{if(!form)return;form.fresh=null;document.querySelectorAll('#stages .before\\:opacity-100').forEach(e=>e.classList.replace('before:opacity-100','before:opacity-0'))},2500)};
const update=(key,fn)=>setStages(form.stages.map(s=>({...s,signers:s.signers.map(o=>o.key===key?fn(o):o)})));
// обрати людину під роль: якщо вона вже є в списку, старий рядок зникає
const assign=(key,o)=>{if(o.key===key)return;const t=flat().find(x=>x.key===key),n={...o,place:t.place};setStages(tidy(without(form.stages,o.key)).map(s=>({...s,signers:s.signers.map(x=>x.key===key?n:x)})))};

// ---------- СПИСКИ ВИБОРУ ----------
const ITEM='relative flex cursor-default items-center gap-2 rounded-md px-3 py-2 text-sm font-medium outline-hidden select-none data-selected:bg-muted [&_svg]:pointer-events-none [&_svg]:shrink-0 ';
const two=(t,d)=>`<div class="flex min-w-0 flex-1 flex-col"><span class="truncate">${esc(t)}</span>${d?`<span class="truncate text-xs font-normal text-muted-foreground tabular-nums">${esc(d)}</span>`:''}</div>`;
const listHtml=(groups,empty)=>{let i=0;pop.acts=[];const g=groups.filter(x=>x&&x[1].length);
 return `<div data-list class="no-scrollbar max-h-72 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none" role="listbox">${g.length?g.map(([h,items])=>`<div class="overflow-hidden p-1.5 text-foreground">${h?`<div class="px-3 py-2 text-xs font-medium text-muted-foreground">${esc(h)}</div>`:''}${items.map(it=>{pop.acts.push(it.act);const n=i++;return `<div role="option" data-i="${n}" ${n===0?'data-selected=""':''} class="${ITEM}">${it.av??''}${two(it.t,it.d)}${it.aside?`<span class="shrink-0 pr-6 text-xs font-normal text-muted-foreground">${it.aside}</span>`:''}</div>`}).join('')}</div>`).join(''):`<div class="py-6 text-center text-sm">${empty}</div>`}</div>`};
const memberItem=(m,act,mail)=>({av:AV(initials(m.last+' '+m.first),'size-8'),t:m.last+' '+m.first,d:'РНОКПП '+pad(m.tin)+(mail?' · '+m.email:''),act});
const peopleGroups=(q,hidden,on,companies)=>{const ok=k=>!hidden.has(k),me=TEAM.find(m=>m.tin===ME),d=q.trim();
 return [
 ['Ти',ok('tin-'+ME)&&match(q,me.last,me.first,pad(ME),'я')?[{...memberItem(me,()=>on(person(ME))),aside:ROLE[me.role]}]:[]],
 companies&&['Мої компанії',match(q,COMPANY.name,COMPANY.code,'моя мої')&&ok('edrpou-'+COMPANY.code)?[{av:COAV(COMPANY.name,'size-8'),t:COMPANY.name,d:'ЄДРПОУ '+COMPANY.code,act:()=>on(company(COMPANY.code,COMPANY.name,true))}]:[]],
 ['Учасники',TEAM.filter(m=>m.tin!==ME&&ok('tin-'+m.tin)&&match(q,m.last,m.first,pad(m.tin),m.email,ROLE[m.role])).map(m=>({...memberItem(m,()=>on(person(m.tin)),1),aside:ROLE[m.role]}))],
 ['Контрагенти',PARTNERS.filter(p=>companies||p.kind==='PERSON').filter(p=>ok(p.kind==='PERSON'?'tin-'+p.tin:'edrpou-'+p.edrpou)&&match(q,p.name,p.tin&&pad(p.tin),p.edrpou)).map(p=>p.kind==='PERSON'?{av:AV(initials(p.name),'size-8'),t:p.name,d:'РНОКПП '+pad(p.tin),act:()=>on(person(p.tin))}:{av:COAV(p.name,'size-8'),t:p.name,d:'ЄДРПОУ '+p.edrpou,act:()=>on(company(p.edrpou,p.name))})],
 ]};
const byCode=(q,hidden,on,companies,groups)=>{const d=q.trim(),none=!groups.some(g=>g&&g[1].length);if(!none)return groups;
 if(/^\d{10}$/.test(d)&&!hidden.has('tin-'+Number(d)))return [['',[{av:ic('plus','size-4'),t:'Додати РНОКПП '+d,act:()=>on(person(Number(d)))}]]];
 if(companies&&/^\d{8}$/.test(d)&&!hidden.has('edrpou-'+d))return [['',[{av:ic('plus','size-4'),t:'Додати ЄДРПОУ '+d,d:'Компанія',act:()=>on(company(d,null))}]]];return groups};
const emptyText=(q,c)=>/^\d+$/.test(q.trim())?(/^(\d{10}|\d{8})$/.test(q.trim())?'Вже додано':c?'Введи повний код - 10 цифр РНОКПП або 8 цифр ЄДРПОУ':'Введи повний РНОКПП - 10 цифр'):'Нікого не знайдено';

const place=(el,anchor,w,align)=>{const r=anchor.getBoundingClientRect();el.style.position='absolute';el.style.width=w?w+'px':'';el.style.top=r.bottom+scrollY+4+'px';el.style.left=(align==='end'?r.right-(w||el.offsetWidth):r.left)+scrollX+'px';el.style.zIndex=50;el.style.transformOrigin=align==='end'?'right top':'center top'};
const closePop=()=>{if(!pop)return;const p=pop;pop=null;p.anchor?.setAttribute?.('aria-expanded','false');p.el.removeAttribute('data-open');p.el.setAttribute('data-closed','');p.el.style.pointerEvents='none';setTimeout(()=>p.el.remove(),100)};
const openPop=(o,cls)=>{closePop();const el=document.createElement('div');el.className=POP+cls;el.setAttribute('data-open','');$('#layer').append(el);pop={...o,el,acts:[]};o.anchor.setAttribute('aria-expanded','true');return el};
const openAdd=()=>{if(pop?.type==='add')return;const c=$('#combo');const el=openPop({type:'add',anchor:$('#add')},'flex flex-col overflow-hidden p-0');place(el,c,c.offsetWidth);drawAdd()};
const drawAdd=()=>{const q=$('#add').value,hidden=new Set(flat().map(o=>o.key)),on=o=>{add(o);$('#add').value='';closePop();$('#add').focus({preventScroll:true})};
 const roles=['Ролі',PRESETS.filter(p=>match(q,p[0])).map(([t,d,p])=>({t,d,act:()=>on(slot({...p}))}))];
 pop.el.innerHTML=listHtml(byCode(q,hidden,on,true,[roles,...peopleGroups(q,hidden,on,true)]),emptyText(q,true))};
const openPick=(key,anchor)=>{if(pop?.key===key)return closePop();const el=openPop({type:'pick',key,anchor},'flex flex-col p-0');
 el.innerHTML=`<div class="flex size-full flex-col overflow-hidden rounded-md bg-popover p-1"><div class="p-1 pb-0"><div class="relative flex h-9 w-full items-center rounded-full border border-border bg-background shadow-inset-input transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">${ic('search','pointer-events-none ml-3 size-4 shrink-0 opacity-50')}<input id="pickq" autocomplete="off" spellcheck="false" placeholder="Ім’я або РНОКПП (ІПН)" class="w-full bg-transparent px-2 text-sm outline-hidden placeholder:text-muted-foreground"></div></div><div id="picklist"></div></div>`;
 place(el,anchor,320,'end');drawPick();$('#pickq').focus({preventScroll:true})};
const drawPick=()=>{const q=$('#pickq').value,o=flat().find(x=>x.key===pop.key),done=f=>()=>{closePop();f()},role=o.place?.role,key=o.key;let g,empty='Нікого не знайдено';
 if(o.kind==='COMPANY'){const set=o.holder||role,hold=t=>done(()=>update(key,x=>({...x,holder:t,place:{...x.place,role:null}}))),av=m=>memberItem(m,hold(m.tin)),l=TEAM.filter(m=>m.tin!==o.holder&&match(q,m.last,m.first,pad(m.tin)));
  g=[set&&!q?['',[{av:ic('ask','size-4 text-muted-foreground'),t:'Будь-хто з ключем компанії',act:hold(null)}]]:null,['Ролі',['DIRECTOR','ACCOUNTANT','OWNER'].filter(r=>r!==role&&match(q,ROLE[r])).map(r=>({t:ROLE[r],d:r==='OWNER'?'Той, хто власник компанії на момент надсилання':'Людину обереш під час надсилання',act:done(()=>update(key,x=>({...x,holder:null,place:{...x.place,role:r}})))}))],['Ти',l.filter(m=>m.tin===ME).map(av)],...['DIRECTOR','ACCOUNTANT'].map(r=>[ROLE[r],l.filter(m=>m.role===r).map(av)])];
 }else{const pick=p=>done(()=>assign(key,p))(),used=new Set(flat().map(x=>x.key));
  const clear=o.kind==='PERSON'&&!q?['',[{av:ic('ask','size-4 text-muted-foreground'),t:role?`Будь-хто з роллю «${ROLE[role]}»`:'Будь-хто',d:'Обереш під час надсилання',act:done(()=>update(key,x=>slot({...x.place})))}]]:null;
  if(role){const l=members(role).filter(m=>'tin-'+m.tin!==key&&match(q,m.last,m.first,pad(m.tin),m.tin===ME&&'я')),it=m=>{const i=memberItem(m,()=>pick(person(m.tin)));if(used.has('tin-'+m.tin))i.d+=' · Вже в списку';return i};
   g=[clear,['Ти',l.filter(m=>m.tin===ME).map(it)],[`З роллю «${ROLE[role]}»`,l.filter(m=>m.tin!==ME).map(it)]];if(!q)empty=`${o.kind==='PLACE'?'Зараз нікого':'Більше нікого'} з роллю «${ROLE[role]}»`;
  }else{const hid=new Set(o.kind==='PERSON'?[key]:[]);g=byCode(q,hid,pick,false,[clear,...peopleGroups(q,hid,pick,false)]);empty=emptyText(q,false)}}
 $('#picklist').innerHTML=listHtml(g,empty)};
const openMenu=(id,anchor)=>{if(pop?.type==='menu'&&pop.id===id)return closePop();const el=openPop({type:'menu',id,anchor},'min-w-48 p-1.5');const it='relative flex w-full cursor-pointer items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium whitespace-nowrap outline-hidden select-none [&_svg]:size-4 [&_svg]:shrink-0 ';
 el.innerHTML=`<button type="button" data-edit="${id}" class="${it}hover:bg-accent focus-visible:bg-accent">${ic('pencil')}Редагувати</button><div class="-mx-1.5 my-1.5 h-px bg-border/50"></div><button type="button" data-del="${id}" class="${it}text-destructive hover:bg-destructive/10 focus-visible:bg-destructive/10">${ic('trash')}Видалити</button>`;place(el,anchor,0,'end')};
const askDelete=id=>{const r=routes.find(x=>x.id===id),el=document.createElement('div');el.id='dialog';el.innerHTML=`<div data-close class="fixed inset-0 z-50 animate-in bg-black/30 backdrop-blur-md duration-100 fade-in-0"></div><div role="dialog" aria-modal="true" aria-labelledby="dt" class="fixed top-1/2 left-1/2 z-50 grid w-full max-w-[425px] -translate-x-1/2 -translate-y-1/2 gap-6 rounded-2xl bg-popover p-6 text-sm shadow-elevation-3 duration-100 outline-none animate-in fade-in-0 zoom-in-95"><button type="button" data-close aria-label="Закрити" class="${B0+BG}absolute top-4 right-4 size-8 [&_svg]:size-4">${ic('x')}</button><div class="flex flex-col gap-2"><h2 id="dt" class="pr-8 text-lg leading-none font-semibold">Видалити маршрут?</h2><p class="text-sm text-muted-foreground">Маршрут «${esc(r.name)}» зникне зі списку. Документи, які вже надіслали за ним, не зміняться</p></div><div class="flex justify-end gap-2 pt-4"><button type="button" data-close class="${B0+BO+SZ}">Скасувати</button><button type="button" data-yes="${id}" class="${B0+BB+SZ}">Видалити</button></div></div>`;$('#layer').append(el);el.querySelector('[data-yes]').focus({focusVisible:false})};
const closeDialog=()=>$('#dialog')?.remove();
let toastT;
const toast=t=>{const b=$('#toaster');clearTimeout(toastT);b.innerHTML=`<div class="toast pre"><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>${t}</div>`;const e=b.firstChild;e.offsetWidth;e.classList.remove('pre');toastT=setTimeout(()=>{e.classList.add('pre');setTimeout(()=>e.remove(),400)},4000)};

// ---------- ПОДІЇ ----------
const render=()=>{closePop();closeDialog();const h=location.hash||'#/',m=h.match(/^#\/routes\/(.+)$/);form=null;flip=new Map();drag=null;let html,title;
 if(m){const r=m[1]==='new'?null:routes.find(x=>x.id===m[1]);if(!r&&m[1]!=='new')return location.replace('#/routes');
  form={id:r?.id,name:r?.name??'',stages:(r?.stages??[]).map(s=>stage([...s])),tried:false};title=r?.name??'Новий маршрут';html=formPage(title)}
 else if(h==='#/routes'){html=routesPage();title='Маршрути підписання'}else{html=docsPage();title='Документи'}
 $('#app').innerHTML=shell(html);document.title=title+' — Підписюк';scrollTo(0,0);if(form)drawStages()};
const save=()=>{form.tried=true;const e=drawErrors();if(e.name)return $('#route-name').focus();if(e.stages)return $('#add').focus();
 const r={id:form.id??'n'+Date.now(),name:form.name.trim(),stages:form.stages.map(s=>s.signers)},old=routes.findIndex(x=>x.id===r.id);if(old>=0)routes[old]=r;else routes.unshift(r);
 go('#/routes');toast(old>=0?'Маршрут збережено':'Маршрут створено')};
const commitRename=ok=>{const e=$('#rename'),k=form?.rename;if(!e||!k)return;const v=e.value.trim();form.rename=null;ok&&v?update(k,o=>({...o,place:{...(o.place??defPlace(o)),label:v}})):drawStages()};

addEventListener('hashchange',render);
document.addEventListener('submit',e=>{e.preventDefault();save()});
document.addEventListener('mousedown',e=>{if(e.target.closest('[role=option]'))e.preventDefault();if(pop&&!pop.el.contains(e.target)&&!pop.anchor.contains(e.target)&&!(pop.type==='add'&&e.target.closest('#combo')))closePop()});
document.addEventListener('click',e=>{const t=e.target,c=s=>t.closest(s);let b;
 if(b=c('[data-i]'))return pop?.acts[+b.dataset.i]();
 if(b=c('[data-menu]'))return openMenu(b.dataset.menu,b);
 if(b=c('[data-go]'))return go(b.dataset.go);
 if(b=c('[data-filter]')){docFilter=b.dataset.filter;return render()}
 if(b=c('[data-edit]')){return go('#/routes/'+b.dataset.edit)}
 if(b=c('[data-del]')){closePop();return askDelete(b.dataset.del)}
 if(b=c('[data-yes]')){routes=routes.filter(r=>r.id!==b.dataset.yes);render();return toast('Маршрут видалено')}
 if(c('[data-close]'))return closeDialog();
 if(!form)return;
 if(t.id==='add')return openAdd();
 if(c('#tpar'))return setStages([stage(flat())]);if(c('#tseq'))return setStages(flat().map(o=>stage([o])));if(c('#tclr'))return setStages([]);
 if(b=c('[data-pick]'))return openPick(b.dataset.pick,b);
 if(b=c('[data-remove]'))return setStages(tidy(without(form.stages,b.dataset.remove)));
 if(b=c('[data-rename]')){form.rename=b.dataset.rename;return drawStages()}});
document.addEventListener('focusin',e=>{if(e.target.id==='add'&&e.target.matches(':focus-visible')&&kbd)openAdd()});
document.addEventListener('focusout',e=>{if(e.target.id==='rename')commitRename(true)});
let kbd=false;document.addEventListener('pointerdown',()=>kbd=false,true);
document.addEventListener('input',e=>{const t=e.target;if(t.id==='route-name'){form.name=t.value;if(form.tried)drawErrors()}
 if(t.id==='add'){pop?.type==='add'?drawAdd():openAdd()}if(t.id==='pickq')drawPick();
 if(t.id==='docq'){docQuery=t.value;render();const q=$('#docq');q.focus();q.setSelectionRange(q.value.length,q.value.length)}});
document.addEventListener('mousemove',e=>{const o=e.target.closest?.('[data-i]');if(o&&!o.hasAttribute('data-selected')){pop.el.querySelector('[data-selected]')?.removeAttribute('data-selected');o.setAttribute('data-selected','')}});
document.addEventListener('keydown',e=>{kbd=e.key==='Tab';
 if(e.target.id==='rename'){if(e.key==='Enter'){e.preventDefault();commitRename(true)}else if(e.key==='Escape')commitRename(false);return}
 if(e.key==='Escape'){if($('#dialog'))return closeDialog();if(pop){const a=pop.anchor;closePop();if(a.id!=='add')a.focus?.()}return}
 if(pop&&pop.type!=='menu'){const all=[...pop.el.querySelectorAll('[data-i]')],i=all.findIndex(x=>x.hasAttribute('data-selected'));
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=all[Math.max(0,Math.min(all.length-1,i+(e.key==='ArrowDown'?1:-1)))];if(n){all[i]?.removeAttribute('data-selected');n.setAttribute('data-selected','');n.scrollIntoView({block:'nearest'})}}
  else if(e.key==='Enter'){e.preventDefault();pop.acts[i]?.()}else if(e.key==='Tab')closePop()}
 else if(e.target.id==='add'&&(e.key==='Enter'||e.key==='ArrowDown')){e.preventDefault();openAdd()}
 if(e.target.closest('input')||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.code==='KeyR'){reset();location.hash==='#/'||!location.hash?render():go('#/')}
 if(e.code==='KeyE'){reset(routes.length>0);render()}
 if(e.code==='KeyH')$('#help').hidden=!$('#help').hidden});
addEventListener('resize',closePop);

// ---------- ПЕРЕТЯГУВАННЯ: на рядок = в один крок, між рядками = окремий крок ----------
const move=(st,key,to)=>{const o=st.flatMap(s=>s.signers).find(x=>x.key===key),i=st.findIndex(s=>s.signers.some(x=>x.key===key));
 if(to.zone==='join'){if(st[i].id===to.id)return st;return tidy(without(st,key).map(s=>s.id===to.id?{...s,signers:[...s.signers,o]}:s))}
 let n=st.findIndex(s=>s.id===to.id)+(to.zone==='after'?1:0);if(st[i].signers.length===1&&(n===i||n===i+1))return st;const c=without(st,key);c.splice(n,0,stage([o]));return tidy(c)};
const zone=y=>{const box=$('#stages'),l=[...box.querySelectorAll('[data-stage]')].map(e=>({id:e.dataset.stage,r:e.getBoundingClientRect()})),ly=y-box.getBoundingClientRect().top,h=l.find(x=>y>=x.r.top&&y<=x.r.bottom);
 if(h){const e=Math.min(h.r.height*.3,14);return{id:h.id,ly,zone:y<h.r.top+e?'before':y>h.r.bottom-e?'after':'join'}}
 if(y<l[0].r.top)return{id:l[0].id,zone:'before',ly};return{id:l.filter(x=>x.r.bottom<y).at(-1).id,zone:'after',ly}};
const stopJoin=()=>{drag.timers.forEach(clearTimeout);drag.timers=[];drag.pend=null;if(drag.join){drag.join=null;drawStages()}};
document.addEventListener('pointerdown',e=>{const g=e.target.closest?.('[data-grip]');if(!g||e.button)return;e.preventDefault();const key=g.dataset.grip,sx=e.clientX,sy=e.clientY;let ghost,r;
 const mv=e=>{if(!drag){if(Math.hypot(e.clientX-sx,e.clientY-sy)<4)return;closePop();const el=document.querySelector(`[data-flip="${key}"]`);r=el.getBoundingClientRect();const o=flat().find(x=>x.key===key);ghost=document.createElement('div');ghost.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;z-index:60;pointer-events:none`;ghost.innerHTML=rowInner(o,'rounded-full! bg-background shadow-elevation-3',true);$('#layer').append(ghost);drag={key,stages:form.stages,timers:[],last:null,join:null,pend:null};document.body.classList.add('dragging');drawStages()}
  ghost.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px)`;const t=zone(e.clientY);
  if(t.zone==='join'){if(drag.pend===t.id)return;stopJoin();if(move(drag.stages,key,t)===drag.stages)return;drag.pend=t.id;drag.timers=[setTimeout(()=>{drag.join=t.id;drawStages()},120),setTimeout(()=>{const s=move(drag.stages,key,t);drag.last=t.ly;drag.join=null;drag.pend=null;drag.timers=[];drag.stages=s;drawStages()},300)];return}
  if(drag.pend)stopJoin();if(drag.last!==null&&Math.abs(t.ly-drag.last)<4)return;const s=move(drag.stages,key,t);if(s!==drag.stages){drag.last=t.ly;drag.stages=s;drawStages()}};
 const end=ok=>()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',cancel);removeEventListener('keydown',esc_,true);document.body.classList.remove('dragging');if(!drag)return;drag.timers.forEach(clearTimeout);let s=drag.stages;if(drag.join)s=move(s,key,{zone:'join',id:drag.join});drag=null;
  if(ok)form.stages=s;drawStages();const to=document.querySelector(`[data-flip="${key}"]`)?.getBoundingClientRect();if(to&&ghost){const f=ghost.getBoundingClientRect();ghost.animate([{transform:ghost.style.transform},{transform:`translate(${to.left-r.left}px,${to.top-r.top}px)`}],{duration:200,easing:'ease'}).onfinish=()=>ghost.remove()}else ghost?.remove()};
 const up=end(true),cancel=end(false),esc_=e=>{if(e.key==='Escape'){e.stopPropagation();cancel()}};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',cancel);addEventListener('keydown',esc_,true)});

reset();render();
