{
  const root=document.querySelector('#explore');
  const view=root.querySelector('.ex-view');
  const style=document.createElement('style');
  style.textContent=`
    .ex-photo{position:absolute;inset:0;z-index:2;background:radial-gradient(ellipse,#244764,#071b30 72%);opacity:0;clip-path:inset(0 100% 0 0);transition:clip-path .55s ease-in-out,opacity .4s}
    .ex-photo svg{mask-image:linear-gradient(to right,transparent 3%,black 18%,black 86%,transparent);stroke:none;filter:drop-shadow(0 7px 8px #00112166)}
    .ex-view.has-photo{cursor:pointer}
    .ex-view.reveal .ex-photo{clip-path:inset(0);opacity:1}
    #explore .ex-toggle{display:grid;grid-template-columns:1fr 1fr;position:relative;width:min(268px,100%);margin:8px auto 20px;padding:4px;border:1px solid #345571;border-radius:30px;background:#091f35}
    #explore .ex-toggle[hidden]{visibility:hidden}
    .ex-toggle::before{content:"";position:absolute;inset:4px auto 4px 4px;width:calc(50% - 4px);border-radius:24px;background:#143c55;box-shadow:inset 0 0 0 1px #48d8ef70;transition:transform .28s ease}
    .reveal + .ex-toggle::before{transform:translateX(100%)}
    #explore .ex-toggle button{display:flex;position:relative;align-items:center;justify-content:center;gap:9px;min-height:42px;font-size:15px;font-weight:400;color:#acc3d7;border-radius:24px}
    #explore .ex-toggle button:hover{color:white}
    #explore .ex-toggle button[aria-pressed=true]{color:#8bf2ff}
    .ex-toggle svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linejoin:round;stroke-linecap:round}
    @media(prefers-reduced-motion:reduce){.ex-toggle::before{transition:none}}
    @media(prefers-reduced-motion:reduce){.ex-photo{transition:none}}
  `;
  root.append(style);
  const layer=document.createElement('div');
  layer.className='ex-photo';
  layer.setAttribute('aria-hidden','true');
  // The two silhouettes follow the original 3:2 studio photograph.
  layer.innerHTML=`<svg viewBox="0 0 900 600">
    <defs><clipPath id="odc-cut"><path d="
    M496 0 L520 0 C514 636 805 913 1357 1044 Q1385 997 1418 998 L1501 1037 Q1539 1015 1567 1050 Q1607 1072 1668 1094 L1682 1089 L1721 1107 Q1749 1105 1805 1143 L1888 1064 L1957 1091 L1986 1233 Q2063 1256 2040 1342 Q2004 1468 1887 1426 L1802 1492 L1779 1492 L1732 1465 L1696 1314 L1603 1265 L1591 1239 Q1542 1198 1474 1175 L1451 1139 L1356 1092 L1350 1081 C746 928 469 659 496 0 Z
    M2013 1577 C2007 1517 2112 1387 2153 1387 L2185 1403 L2214 1407 L2318 1478 L2320 1506 Q2342 1494 2388 1539 L2405 1539 L2494 1608 L2496 1628 Q2510 1620 2545 1652 L2544 1666 Q2561 1656 2590 1683 L2591 1703 Q2608 1693 2643 1722 L2644 1743 Q2661 1731 2694 1758 L2694 1787 Q2721 1762 2753 1817 Q2781 1869 2914 1968 L3500 2419 L3494 2436 L3760 2591 H3595 L3450 2505 L3437 2522 L2790 2129 Q2675 2055 2555 2019 L2544 2002 L2524 2002 L2493 1981 L2486 1963 L2469 1961 L2444 1946 L2437 1921 L2419 1923 L2393 1901 L2389 1877 L2371 1878 L2343 1856 L2337 1839 L2321 1838 L2183 1730 L2168 1700 L2137 1697 L2038 1623 L2033 1599 Z"/>
    </clipPath></defs>
    <g transform="translate(450 300) scale(.359) translate(-1944 -1296)">
      <image href="assets/odc/FZ9A0032.jpg" width="3887" height="2591" clip-path="url(#odc-cut)"/>
    </g></svg>`;
  const cycles=layer.cloneNode(false);
  cycles.innerHTML=`<svg viewBox="0 0 900 600">
    <defs><clipPath id="cycles-cut"><path d="
    M0 46 Q43 102 110 144 Q114 140 119 144 Q175 174 274 218 L301 225 L364 258 L403 278 L410 287 L451 312 Q461 319 441 349 Q428 370 416 367 L401 362 L372 345 L357 340 L267 285 Q182 219 101 164 L100 155 Q45 117 0 69 Z
    M463 359 Q473 336 491 322 L526 345 L546 320 L560 330 L544 361 L551 361 L589 389 L586 393 L628 425 L635 428 L641 440 L672 461 L670 465 Q777 521 900 554 L900 571 Q780 535 685 489 L900 586 L900 600 H882 L657 481 L652 485 L618 465 L606 463 L558 433 L519 406 L513 405 L495 426 L482 419 L494 390 L467 370 Z"/>
    </clipPath></defs>
    <g transform="translate(450 258) scale(1.2) translate(-450 -300)">
      <image href="assets/odc/odc-01.jpg" width="900" height="600" clip-path="url(#cycles-cut)"/>
    </g></svg>`;
  const ofc=layer.cloneNode(false);
  ofc.innerHTML=`<svg viewBox="0 0 900 600" style="mask-image:linear-gradient(black 75%, transparent 99%)">
    <defs><clipPath id="ofc-real"><path d="
    M201 314 L265 202 H392 L455 314 L392 425 H267 Q255 489 258 600 H222 Q219 463 241 384 Z
    M451 600 Q440 398 465 327 Q459 305 485 290 L504 252 L536 231 L565 218 L591 217 Q644 220 663 278 Q679 350 609 380 Q557 397 507 359 Q482 438 493 600 Z"/>
    </clipPath></defs>
    <g transform="translate(450 278) scale(1.33) translate(-433 -306)">
      <image href="assets/ofc/ofc-03.jpg" width="900" height="600" clip-path="url(#ofc-real)"/>
    </g></svg>`;
  const socket=layer.cloneNode(false);
  socket.innerHTML=`<svg viewBox="0 0 520 347" style="mask-image:linear-gradient(black 78%, transparent)">
    <defs><clipPath id="socket-outline"><path d="M128 355 L211 268 L329 299 L366 412 L282 500 L251 493 L210 536 L190 548 L150 594 Q109 640 69 780 H39 Q66 656 111 580 L115 558 L137 520 L143 478 L153 439Z"/></clipPath></defs>
    <g transform="translate(0 -237)"><image href="assets/ofc/FZ9A9960.jpg" width="520" height="780" clip-path="url(#socket-outline)"/></g>
  </svg>`;
  function cutout(id,src,box,w,h,path,cables=false){
    const frame=layer.cloneNode(false);
    const image='<image href="assets/'+src+'.jpg" width="'+w+'" height="'+h+'"/>';
    frame.innerHTML='<svg viewBox="'+box+'"><defs><clipPath id="'+id+'"><path d="'+path+'"/></clipPath></defs>'+
      (cables?'<g filter="url(#cable-colour)">'+image+'</g>':'')+
      '<g clip-path="url(#'+id+')">'+image+'</g></svg>';
    if(id==='odc-four'||id==='odc-loop'){
      // Fade at the photograph's bounds, inside the SVG letterboxing.
      const svg=frame.firstElementChild;
      svg.querySelector('defs').insertAdjacentHTML('beforeend',`
        <linearGradient id="${id}-fade">
          <stop offset="4%" stop-color="white" stop-opacity="0"/>
          <stop offset="9%" stop-color="white" stop-opacity=".16"/>
          <stop offset="21%" stop-color="white"/>
          <stop offset="79%" stop-color="white"/>
          <stop offset="91%" stop-color="white" stop-opacity=".16"/>
          <stop offset="96%" stop-color="white" stop-opacity="0"/>
        </linearGradient>
        <mask id="${id}-edges" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">
          <rect width="${w}" height="${h}" fill="url(#${id}-fade)"/>
        </mask>`);
      svg.querySelectorAll(':scope > g').forEach(group=>group.setAttribute('mask','url(#'+id+'-edges)'));
    }
    return frame;
  }
  // Keep coloured jackets independently of the polished metal silhouettes.
  root.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <filter id="cable-colour" color-interpolation-filters="sRGB">
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 2 0 -2 0 -.22" result="yellow"/>
      <feColorMatrix in="SourceGraphic" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -2 0 2 0 -.22"/>
      <feMerge><feMergeNode/><feMergeNode in="yellow"/></feMerge>
    </filter></defs></svg>`);
  const four=cutout('odc-four','odc/odc-02','0 42 500 382',500,420,'M184 119L195 109L280 112L292 123L289 209L277 221L194 218L183 207Z',true);
  const loop=cutout('odc-loop','odc/odc-03','0 0 500 371',500,371,'M113 136Q115 116 133 122L149 127L160 136L205 127L217 134L221 198L215 205L154 220L146 212L140 172L116 146Z M437 266L450 262L451 268L438 273Z M460 303L471 297L474 302L462 309Z',true);
  const connected=cutout('ofc-joined','ofc/ofc-02','0 0 500 333',500,333,'M30 333L121 264L121 261L179 218L201 196L208 195L214 187L253 157L251 146L257 132L272 135L304 114L309 117L347 88L359 83L420 36L456 0H473L431 46L429 52L372 96L366 109L326 139L324 146L299 166L288 186L277 182L220 222L194 241L132 277L129 277L57 333Z');
  const temperature=cutout('odc-temperature','odc/FZ9A9979','-490 1050 3570 2380',2591,3887,
    'M1316 2097L1347 1943L1390 1909L1486 1947L1548 1890L1594 1838L1630 1785Q1675 1760 1712 1828L1680 1890L1658 1930L1600 1995L1616 2023L1563 2190L1529 2226L1456 2195Q1380 2240 1328 2166Z',true);
  const protection=cutout('odc-face','odc/FZ9A9997','131.25 1054.125 2187.5 1458.75',2471,3706,'M823 1740L882 1666L978 1521L1015 1445L1073 1415L1158 1432L1347 1441L1411 1432L1473 1471L1499 1561L1586 1766Q2010 1686 2471 1930V2030Q2010 2010 1612 1855L1560 1972L1454 2106L1380 2170L1230 2200Q1360 2360 2020 2470V2640Q975 2440 911 2000L824 1791Z');
  const photos={
    'odc/ip68':protection,
    'odc/diagram':layer,'odc/front':four,'odc/four':four,'odc/assembly':loop,
    'odc/loop':temperature,'odc/cycles':cycles,'ofc/socket':socket,
    'ofc/pair-detail':ofc,'ofc/connected':connected
  };
  const toggle=document.createElement('div');
  toggle.setAttribute('role','group');
  toggle.setAttribute('aria-label','Вид сборки');
  toggle.innerHTML=`
    <button type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 21 7v10l-9 5-9-5V7Z M3 7l9 5 9-5 M12 12v10"/><path stroke-dasharray="2 3" d="M12 2v10"/></svg>Чертёж</button>
    <button type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/></svg>Фото</button>`;
  const [drawingButton,photoButton]=toggle.children;
  toggle.className='ex-toggle';
  view.after(toggle);
  let pinned=false;
  function show(active){
    view.classList.toggle('reveal',active);
    view.querySelector('.ex-photo')?.setAttribute('aria-hidden',String(!active));
    drawingButton.setAttribute('aria-pressed',String(!active));
    photoButton.setAttribute('aria-pressed',String(active));
  }
  function update(){
    const key=root.querySelector('.ex-options [aria-pressed="true"]')?.dataset.photo;
    const photo=photos[key || view.querySelector('.shown')?.dataset.frame];
    const available=!!photo;
    view.classList.toggle('has-photo',available);
    toggle.hidden=!available;
    for(const item of view.querySelectorAll('.ex-photo'))if(item!==photo)item.remove();
    if(photo && !view.contains(photo))view.append(photo);
    show(pinned && available);
  }
  view.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'&&!toggle.hidden)show(true);
  });
  view.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!pinned)show(false)});
  function selectMode(photo){pinned=photo;show(photo)}
  drawingButton.onclick=()=>selectMode(false);
  photoButton.onclick=()=>selectMode(true);
  view.addEventListener('click',()=>{if(!toggle.hidden)selectMode(!pinned)});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=false;show(false)}});
  new MutationObserver(update).observe(root.querySelector('.ex-options'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  update();
}
