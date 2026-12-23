{
  const root = document.querySelector('#explore');
  const tabs = [...root.querySelectorAll('.ex-switch button')];
  const options = root.querySelector('.ex-options');
  const view = root.querySelector('.ex-view');

  const intro=document.createElement('p');
  intro.className='ex-intro';
  root.querySelector('.ex-switch').after(intro);
  const descriptions=[
    'Защищённые оптические кабельные сборки на 2 или 4 волокна для наружных линий, телекоммуникационного и промышленного оборудования.',
    'Многоволоконные защищённые соединения NKT PRO для построения линий на 12 или 24 оптических волокна.'
  ];
  const thread=['Резьбовой механизм соединения','Резьба фиксирует вилку в приборной розетке.'];
  const fiber=['Одномодовые и многомодовые исполнения'];
  const series=[
    [
      thread,
      ['Защита IP68','Защита от пыли и погружения в воду.','odc/ip68'],
      ['Вносимые потери менее 0,3 дБ','На одно оптическое соединение.'],
      ['1000+ циклов соединения','После 1000 циклов соединения характеристики сохраняются.'],
      ['Диапазон рабочих температур −60…+85 °C','В зависимости от кабеля и конфигурации.'],
      fiber
    ],
    [
      thread,
      ['Защита IP67','Защита от пыли и погружения в воду.'],
      ['Вилка и розетка','Кабельная вилка подключается к приборной розетке.'],
      ['Не менее 500 циклов соединения'],
      ['Конфигурации с ответвлением на стандартные оптические соединители','На схеме OFC-12 с 12 соединителями LC/UPC.'],
      fiber
    ]
  ];
  // Visible end arcs wrap around the outside. Hidden halves use dashed strokes.
  function plug(){
    function rim(x,r){
      const a = x-r*.51;
      return `<path d="M${x} -${r} C${a} -${r} ${a} ${r} ${x} ${r}"/>
        <path class="inside" d="M${x} -${r} C${2*x-a} -${r} ${2*x-a} ${r} ${x} ${r}"/>`;
    }
    return `<g transform="translate(821 538) rotate(30)" class="plug">
      <g class="sleeve">
        <path d="M113 -67 H418 L428 -61 M113 67 H418 L428 61"/>
        ${rim(113,67)+rim(407,67)+rim(418,67)}
      </g>
      <g class="ribbed-collar">
        <path d="M0 -81 H19 L26 -91 H104 L113 -76 M0 81 H19 L26 91 H104 L113 76"/>
        ${rim(0,81)+rim(8,81)+rim(19,81)+rim(26,91)+rim(104,91)}
        ${Array.from({length:8},(_,i)=>{
          const angle=(i+.5)*Math.PI/8;
          const edge=a=>[26-34.8*Math.sin(a),91*Math.cos(a)];
          const [x,y]=edge(angle-.065), [u,v]=edge(angle+.065);
          return '<path d="M'+x+' '+y+' h78 L'+(u+78)+' '+v+' h-78 Z"/>';
        }).join('')}
      </g>
      <g class="inside">
        <path d="M0 -45 H104 L132 -22 H168 M0 45 H104 L132 22 H168 M132 0 H760"/>
        <ellipse cx="94" rx="22" ry="46"/>
      </g>
      <g class="boot">
        <path d="M428 -61 H518 Q538 -61 558 -48 L748 -24 M428 61 H518 Q538 61 558 48 L748 24"/>
        ${rim(428,61)+rim(518,61)+rim(748,24)}
      </g>
      <path class="lead" d="M748 -18 H1000 M748 18 H1000"/>
    </g>`;
  }

  // Asset, magnification and vertical offset in percent of the stage.
  const views = [
    [['diagram',1.55],['front',1.24],['assembly',.92],['four',.88,-3],['loop',.72,-13],['cycles',1.2,-7]],
    [['diagram',1.08],['front',1.24],['connected',1],['pair-detail',1.12,9],['socket',1,-6],['fanout',1]]
  ];
  const order = [[0,1,2,5,4,3],[4,2,3,0,5,4]];
  function fanout(){
    const panel=document.createElement('div');
    panel.className='ex-frame ex-fanout';
    panel.setAttribute('aria-hidden','true');
    const ends=Array.from({length:12},(_,i)=>{
      const y=44+i*46, x=595+38*Math.cos((i-5.5)*.28);
      const start=300+(i-5.5)*4;
      return `<path d="M253 ${start} C375 ${start} 427 ${y} ${x} ${y}" stroke-width="1.8"/>
        <use href="#lc-tip" transform="translate(${x} ${y}) scale(-.57 .57)"/>`;
    }).join('');
    panel.innerHTML=`<svg viewBox="-38 -26 1010 672">
      <defs><g id="lc-tip"><svg x="-321" y="-32" width="323" height="67" viewBox="280 832 323 67" overflow="hidden">
      <image href="assets/odc/assembly.png" width="832" height="1248" style="filter:contrast(1.65) brightness(1.5)"/></svg></g></defs>
      <path d="M0 287 H147 L174 278 H207 V271 H253 V329 H207 V322 H174 L147 313 H0 M147 287 V313 M174 278 V322 M207 278 V322 M245 271 V329"/>
      <path class="inside" d="M0 296 H160 L251 280 M0 304 H160 L251 320 M0 300 H253"/>
      ${ends}
    </svg>`;
    return panel;
  }
  function plugFaces(){
    const panel=document.createElement('div');
    panel.className='ex-frame ex-faces';
    panel.setAttribute('aria-hidden','true');
    // Front view of the cable plug, key up. Each row contains twelve fibers.
    const face=(model,x)=>{
      const dots=Array.from({length:model},(_,i)=>
        '<circle cx="'+(x-27.5+5*(i%12))+'" cy="'+(model===12?175:i<12?170:180)+'" r="1.7"/>').join('');
      return `<g>
        <clipPath id="ofc-face-${model}"><circle cx="${x}" cy="175" r="164"/></clipPath>
        <g clip-path="url(#ofc-face-${model})">
          <image href="assets/ofc/front.png" width="832" height="1248" style="clip-path:path('M250 465 H510 L555 565 Q575 619 546 695 L520 773 H250Z')" transform="translate(${x} 175) rotate(180) translate(-414 -617)"/>
        </g>
        <path transform="translate(${x} 175) rotate(180) translate(-414 -617)" d="M555 565 Q579 619 546 695" stroke-width="1.25"/>
        <g transform="translate(${x} 175)" stroke-width="1.2">
          <rect x="-48" y="-18" width="96" height="36" fill="#071b30" rx="2"/>
          <circle cx="-40" r="5"/><circle cx="40" r="5"/>
        </g>
        <g stroke="none" fill="#88fbff">${dots}</g>
        <text x="${x}" y="364">OFC-${model}</text>
      </g>`;
    };
    panel.innerHTML='<svg viewBox="0 0 680 453">'+face(12,179)+face(24,501)+'</svg>';
    return panel;
  }
  function scene(s,[name,scale,offset=0]){
    if(name==='fanout')return fanout();
    if(s && name==='front')return plugFaces();
    const panel=document.createElement('div');
    panel.className='ex-frame';
    panel.setAttribute('aria-hidden','true');
    const img=new Image();
    img.src='assets/'+(s?'ofc':'odc')+'/'+name+'.png';
    img.alt='';
    panel.append(img);
    img.style.height='auto';
    img.style.top='50%';
    img.style.left='0';
    img.style.transform='translateY(-50%)';
    panel.style.transform='translateY('+offset+'%) scale('+scale+')';
    if(s && name==='pair-detail'){
      const inserts=document.createElementNS('http://www.w3.org/2000/svg','svg');
      inserts.setAttribute('viewBox','0 0 1536 1024');
      inserts.setAttribute('aria-hidden','true');
      const channels=Array.from({length:24},(_,i)=>
        '<circle cx="'+((i%12-5.5)*6.4)+'" cy="'+(i<12?-4:4)+'" r="1.65"/>').join('');
      inserts.innerHTML=['translate(557 415) rotate(-13)','translate(1080 387) rotate(-70) scale(.87 1)'].map(t=>
        '<g transform="'+t+'" stroke="none" fill="#46ddfa"><rect x="-43" y="-12" width="86" height="24" fill="#071b30"/>'+channels+'</g>').join('');
      inserts.insertAdjacentHTML('beforeend',`<g transform="translate(540 414) rotate(-13)" stroke-width="1.9" stroke="#00e4ff">
        <path fill="#071b30" d="M-150 -79 L-150 79 L-142 73 L-142 -74Z M150 -79 L150 79 L142 73 L142 -74Z"/>
        <path stroke="#1254a2" stroke-dasharray="6 6" d="M-188 0 H-117 M117 0 H188 M0 -185 V-108 M0 108 V185"/>
      </g>`);
      inserts.insertAdjacentHTML('afterbegin',`<defs>
        <filter id="ofc-palette" color-interpolation-filters="sRGB">
          <feComponentTransfer>
            <feFuncR type="linear" slope=".5"/>
            <feFuncG type="gamma" amplitude="1.33" exponent="1.16" offset="0"/>
            <feFuncB type="linear" slope="1.26" intercept="-.036"/>
          </feComponentTransfer>
        </filter>
      </defs>`);
      panel.append(inserts);
      img.style.filter='contrast(1.65) url(#ofc-palette)';
    }
    if(s && name==='diagram'){
      img.style.clipPath='polygon(0 0,81.4% 0,14.7% 100%,0 100%)';
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 1536 1024');
      svg.innerHTML=plug()+'<path class="inside" transform="translate(692 466) rotate(30)" d="M-540 0 H-90 M-290 -19 H-66 M-290 19 H-66"/>';
      panel.append(svg);
    }
    return panel;
  }
  const files = {
    ...Object.fromEntries([...document.querySelectorAll('[data-pdf]')].map(a=>[a.dataset.pdf,a.href])),
    'OFC-12': null, 'OFC-24': null
  };
  let selectors=[];
  function choose(s){
    intro.textContent=descriptions[s];
    selectors=[];
    const docs=root.querySelector('.ex-docs');
    const models=Object.keys(files).filter(name=>name.startsWith(s?'OFC':'ODC'));
    docs.querySelector('div').replaceChildren(...models.map(name=>{
      const url=files[name];
      const link=document.createElement(url?'a':'button');
      link.textContent='PDF '+name+' ↗';
      if(url){
        link.href=url;
        link.target='_blank';
        link.rel='noopener';
      }else{
        link.disabled=true;
      }
      return link;
    }));
    tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===s));
    const frames=views[s].map(spec=>{
      const frame=scene(s,spec);
      frame.dataset.frame=(s?'ofc/':'odc/')+spec[0];
      return frame;
    });
    view.replaceChildren(...frames);
    options.replaceChildren();
    series[s].forEach(([title,description,photoKey],index)=>{
      const button=document.createElement('button');
      const label=document.createElement('span');
      label.className='ex-label';
      label.textContent=title;
      button.append(label);
      if(photoKey)button.dataset.photo=photoKey;
      const note=document.createElement('small');
      note.textContent=description;
      if(description)label.append(note);
      options.append(button);
      function select(){
        if(button.getAttribute('aria-pressed')==='true')return;
        for(const item of options.children)item.setAttribute('aria-pressed',item===button);
        frames.forEach((frame,i)=>frame.classList.toggle('shown',i===order[s][index]));

      }
      selectors.push(select);
      button.onpointermove=e=>{if(e.pointerType==='mouse')select()};
      button.onfocus=button.onclick=select;
      if(!index)select();
    });
  }
  const sceneBox=root.querySelector('.ex-scene');
  const mobile=matchMedia('(max-width:900px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const shell=root.querySelector('.shell');
  const content=root.querySelector('.ex-content');
  const track=document.createElement('div');
  content.before(track);
  track.append(content);
  let stage, top, step, last=-1;
  function layout(){
    const available=innerHeight-55;
    stage=null;
    root.classList.remove('ex-pinned');
    track.classList.remove('ex-pinned');
    if(!mobile.matches && !reduced.matches){
      if(shell.offsetHeight<=available)stage=shell;
      else if(content.offsetHeight<=available)stage=content;
    }
    if(!stage)return;
    top=55+(available-stage.offsetHeight)/2;
    step=Math.round(innerHeight*.28);
    const parent=stage.parentElement;
    parent.style.setProperty('--pin-top',top+'px');
    parent.style.setProperty('--travel',step*selectors.length+'px');
    parent.classList.add('ex-pinned');
  }
  function start(){
    return scrollY+stage.parentElement.getBoundingClientRect().top+
      parseFloat(getComputedStyle(stage.parentElement).paddingTop)-top;
  }
  function followScroll(){
    if(reduced.matches)return;
    let index=0;
    if(stage){
      index=Math.max(0,Math.min(selectors.length-1,Math.floor((scrollY-start())/step)));
    }else{
      const line=mobile.matches ? sceneBox.getBoundingClientRect().bottom+65 : innerHeight*.42;
      for(const [i,item] of [...options.children].entries()){
        const box=item.getBoundingClientRect();
        if(box.top+box.height/2<=line)index=i;
      }
    }
    if(index!==last){last=index;selectors[index]()}
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>{
    if(tab.getAttribute('aria-pressed')==='true')return;
    choose(i);
    layout();
    last=0;
    if(stage && scrollY>start())scrollTo({top:start(),behavior:'instant'});
  });
  choose(0);
  function refresh(){layout();followScroll()}
  refresh();
  document.fonts.ready.then(refresh);
  reduced.addEventListener('change',refresh);
  addEventListener('resize',refresh);
  addEventListener('scroll',followScroll,{passive:true});
}
