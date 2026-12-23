(()=>{
  const root=document.querySelector('#selection-control');
  const box=root.firstElementChild;
  const board=root.querySelector('.selection-control-board');
  const expert=box.querySelector('.plant-expert');
  const span=7;
  const steps=[...board.querySelectorAll('.selection-control-item')];
  const icons=[
    'M6 2h8l5 5v15H6z M14 2v6h5M9 12h7M9 16h5',
    'M2 6h4m4 0h12M2 12h12m4 0h4M2 18h6m4 0h10M6 4h4v4H6zM14 10h4v4h-4zM8 16h4v4H8z',
    'M3 5h18v14H3zM3 6l9 7 9-7',
    'M1 12Q12 -4 23 12Q12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
    'M2 8q5-10 10 0t10 0M2 13q5-10 10 0t10 0M2 18q5-10 10 0t10 0',
    'M2 3v18h20M5 14h4l3-8 4 11 2-6h4'
  ];
  const nav=document.createElement('div');
  nav.className='route-nav';
  nav.innerHTML='<div class="route-window"><div class="route-line"></div></div><button aria-label="Предыдущий этап">←</button><button aria-label="Следующий этап">→</button>';
  board.before(nav);
  const rail=nav.querySelector('.route-line');
  const [prev,next]=nav.querySelectorAll('button');
  const dots=steps.map((step,i)=>{
    const label=step.parentElement.firstElementChild.textContent;
    step.firstElementChild.textContent=label+'  /  0'+(i+1)+' из 06';
    const dot=document.createElement('button');
    dot.setAttribute('aria-label',step.querySelector('h3').textContent);
    dot.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';
    dot.onclick=()=>go(i);
    rail.append(dot);
    return dot;
  });
  let index=-1;
  function go(i){
    if(i<0||i>=steps.length)return;
    const y=root.getBoundingClientRect().top+scrollY-55;
    scrollTo({top:y+(root.offsetHeight-box.offsetHeight)*(i+.35)/span,behavior:'smooth'});
  }
  prev.onclick=()=>go(index-1);
  next.onclick=()=>go(index+1);
  function draw(){
    if(!root.classList.contains('rolling'))return;
    const raw=(55-root.getBoundingClientRect().top)/(root.offsetHeight-box.offsetHeight)*span-.35;
    const pos=Math.min(5,Math.max(0,raw));
    const fade=Math.min(1,Math.max(0,(raw-5.4)/.65));
    // Finish fading the steps before revealing the portrait, in either direction.
    const stepsOut=Math.min(1,fade*2);
    const expertIn=Math.max(0,fade*2-1);
    box.style.setProperty('--expert',stepsOut);
    expert.style.setProperty('--expert',expertIn);
    expert.inert=expertIn<.5;
    nav.inert=stepsOut>=.5;
    const i=Math.round(pos);
    const d=pos-i;
    const f=Math.min(1,Math.max(0,(Math.abs(d)-.23)/.27));
    rail.style.transform='translateX('+(-(i+Math.sign(d)*f*f*(1.5-f))*100)+'%)';
    board.style.opacity=(1-f*.95)*(1-stepsOut);
    board.style.transform='translateY('+f*23+'px)';
    if(i===index)return;
    index=i;
    steps.forEach((step,n)=>{
      step.classList.toggle('current',i===n);
      dots[n].setAttribute('aria-current',i===n?'step':'false');
      dots[n].tabIndex=i===n?0:-1;
    });
    prev.disabled=!i;next.disabled=i===5;
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function layout(){
    root.classList.toggle('rolling',!reduced.matches);
    if(root.classList.contains('rolling')){
      const footer=box.querySelector('.selection-control-footer');
      const top=innerWidth>800?56:12;
      const available=footer.offsetTop-top-12;
      expert.style.top=(top+available/2)+'px';
      if(box.scrollHeight>box.clientHeight+2||expert.offsetHeight>available)root.classList.remove('rolling');
    }
    if(!root.classList.contains('rolling'))expert.inert=nav.inert=false;
    draw();
  }
  root.classList.add('route');
  addEventListener('scroll',draw,{passive:true});
  addEventListener('resize',layout);
  reduced.onchange=layout;
  document.fonts.ready.then(layout);
  layout();
})();
