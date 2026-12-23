{
  const root=document.querySelector('#applications');
  const stage=root.querySelector('.use-stage');
  const photos=root.querySelector('.use-photos');
  const slides=[...photos.children];
  const nav=root.querySelector('.use-nav');
  const motion=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:480px)');
  const clamp=t=>Math.max(0,Math.min(1,t));
  const ease=t=>clamp(t)**2*(3-2*clamp(t));
  const travel=()=>root.offsetHeight-stage.offsetHeight;
  function paint(){
    if(!motion.matches)return;
    const t=slides.length*clamp((55-root.getBoundingClientRect().top)/travel());
    const current=Math.min(slides.length-1,Math.floor(t));
    slides.forEach((slide,i)=>{
      const p=t-i;
      slide.style.opacity=i?ease((p+.16)/.32):1;
      slide.style.visibility=Math.abs(p-.5)>.68?'hidden':'visible';
      slide.firstElementChild.style.transform='scale('+(1+.065*(1-clamp(p)))+')';
      const text=slide.lastElementChild;
      text.style.opacity=(i?ease((p+.01)/.18):1)*(i===slides.length-1?1:1-ease((p-.82)/.18));
      text.style.transform=i?'translateY('+(1-clamp(p/.2))*20+'px)':'none';
      nav.children[i].setAttribute('aria-current',i===current);
    });
  }
  function setup(){
    root.classList.toggle('animated',motion.matches);
    if(!motion.matches)stage.querySelectorAll('[style]').forEach(el=>el.removeAttribute('style'));
    paint();
  }
  [...nav.children].forEach((button,i)=>button.onclick=()=>scrollTo({
    top:scrollY+root.getBoundingClientRect().top-55+travel()*(.4+i)/slides.length,behavior:'smooth'
  }));
  motion.addEventListener('change',setup);
  addEventListener('scroll',paint,{passive:true});
  addEventListener('resize',setup);
  setup();
}
