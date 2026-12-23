(()=>{
  const track=document.querySelector('.mark-track');
  const stage=track.firstElementChild;
  const video=stage.querySelector('video');
  const button=stage.querySelector('button');
  const letters=document.querySelector('#mark-letters');
  const plate=document.querySelector('#mark-plate');
  const clip=stage.querySelector('#mark-video');
  for(const shape of letters.children)clip.append(shape.cloneNode(true));
  const flow=stage.querySelector('.mark-flow');
  const copy=stage.querySelector('.mark-copy');
  const workshop=stage.querySelector('.workshop');
  const capabilities=stage.querySelector('.capabilities');
  const features=[...capabilities.querySelectorAll('li')];

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>x*x*(3-2*x);
  let paused=reduced.matches, visible=false, pending=false;
  function playback(){
    if(visible&&!paused)video.play().catch(()=>{if(visible&&video.paused){paused=true;label()}});
    else video.pause();
    label();
  }
  function label(){
    flow.style.animationPlayState=paused||!visible?'paused':'running';
    button.textContent=paused?'▶':'Ⅱ';
    button.setAttribute('aria-label',paused?'Запустить анимацию':'Приостановить анимацию');
  }
  button.onclick=()=>{paused=!paused;playback()};
  function render(){
    pending=false;

    const w=stage.clientWidth,h=flow.clientHeight;
    const travel=Math.max(1,track.offsetHeight-h);
    const pinned=!reduced.matches&&stage.clientHeight===h;
    const scroll=pinned?clamp((55-track.getBoundingClientRect().top)/travel):0;
    const intro=.60;
    const episode=scroll/.18;
    const phase=clamp((scroll-.18)/(intro-.18));
    const rise=ease(clamp(phase/.18));
    const out=ease(clamp((phase-.90)/.10));

    capabilities.style.opacity=pinned?rise*(1-out):1;
    features.forEach((item,i)=>{
      const visible=pinned?ease(clamp((phase-.15-i*.09)/.12)):1;
      item.style.opacity=visible;
      item.style.transform='translateY('+(1-visible)*24+'px)';
    });
    const progress=clamp((scroll-intro)/(1-intro));
    const exit=ease(clamp((episode-.8)/.2));
    workshop.style.opacity=pinned?1-exit:1;
    workshop.style.transform='translateY('+(-30*exit)+'px)';
    const p=clamp(progress/.84);
    const reveal=ease(clamp((p-.12)/.21));
    const wash=ease(clamp(p/.27));
    letters.style.opacity=1-reveal;
    copy.style.opacity=1-ease(clamp(phase/.09));
    button.classList.toggle('on-light',wash<.55);
    const a=ease(clamp(p/.43)),b=clamp((p-.43)/.48);
    const bounds=copy.getBoundingClientRect();
    button.style.setProperty('--mark-left',bounds.left+'px');
    const initial=Math.min(bounds.width/485,620/485,w*(w<650?.77:.42)/485,h*.16/110);
    const full=Math.min(w*.91/400,h*.6/68);
    // Centre the final zoom on the vertical stroke of P.
    const scale=(initial+(full-initial)*a)*Math.pow(Math.max(w/14,h/60)/full, b*b*(2-b));
    const transform='translate('+w/2+' '+h*.5+') scale('+scale+') translate('+(-295+12*a-18*b)+' -143)';
    letters.setAttribute('transform',transform);
    const cover=Math.max(w/380,h/106);
    const arrowScale=Math.max(initial+(full-initial)*a, initial*Math.pow(cover/initial,wash));
    plate.setAttribute('transform','translate('+w/2+' '+h*.5+') scale('+arrowScale+') translate(-295 -143)');
    clip.setAttribute('transform',transform);
    video.style.opacity=reveal;
    button.hidden=reduced.matches;
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(render)}}
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback();schedule()}).observe(track);
  addEventListener('scroll',()=>{if(visible)schedule()},{passive:true});
  addEventListener('resize',schedule);
  reduced.onchange=()=>{paused=reduced.matches;playback();schedule()};
  render();
})();
