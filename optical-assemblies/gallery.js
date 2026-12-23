{
  const gallery=document.querySelector('#gallery');
  const nav=document.querySelector('.landing-nav');
  const stage=gallery.querySelector('.gallery-stage');
  const shots=[...gallery.querySelectorAll('.gallery-images > *')];
  const fact=gallery.querySelector('.gallery-fact');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let current=-1;
  const buttons=shots.map((shot,index)=>{
    const button=document.createElement('button');
    button.setAttribute('aria-label',shot.alt);
    button.onclick=()=>{
      if(reduced.matches)display(index);
      else window.scrollTo({top:scrollY+gallery.getBoundingClientRect().top-nav.offsetHeight+
        (gallery.offsetHeight-stage.offsetHeight)*(index+.5)/shots.length,behavior:'instant'});
    };
    gallery.querySelector('.gallery-controls').append(button);
    return button;
  });
  function display(index){
    if(current===index)return;
    current=index;
    shots.forEach((shot,i)=>{
      shot.classList.toggle('current',index===i);
      shot.setAttribute('aria-hidden',index!==i);
      buttons[i].setAttribute('aria-pressed',index===i);
    });
    fact.querySelector('strong').textContent=shots[index].dataset.value;
    fact.querySelector('span').textContent=shots[index].dataset.detail;
    const copy=gallery.querySelector('.gallery-copy');
    copy.querySelector('h2').textContent=shots[index].dataset.title;
    copy.querySelector('p').textContent=shots[index].dataset.note;
    if(!reduced.matches && gallery.getBoundingClientRect().top<innerHeight){
      fact.getAnimations().forEach(animation=>animation.cancel());
      fact.animate([{opacity:0,transform:'translateX(22px)'},{opacity:1,transform:'translateX(0)'}],{duration:400,easing:'ease-out'});
      copy.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:430,easing:'ease-out'});
    }
    gallery.querySelector('.gallery-count').textContent='0'+(index+1)+' / 0'+shots.length;
  }
  function render(){

    const distance=gallery.getBoundingClientRect().top-nav.offsetHeight;
    const height=stage.offsetHeight;
    const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
    if(reduced.matches)return;
    const reveal=smooth(-distance/(height*.30));
    stage.style.setProperty('--drawing',1-reveal);
    stage.style.setProperty('--caption',smooth((reveal-.44)/.56));
    stage.style.setProperty('--tools-events',reveal>.7?'auto':'none');
    const progress=-distance/(gallery.offsetHeight-height);
    const position=Math.max(0,Math.min(1,progress))*shots.length;
    display(Math.min(shots.length-1,Math.floor(position)));
    shots.forEach((shot,i)=>{
      const zoom=1+.072*(1-smooth(position-i));
      if(!i)stage.style.setProperty('--intro-scale',zoom);
      shot.style.setProperty('--zoom',zoom);
    });
  }
  function resize(){
    gallery.style.setProperty('--nav',nav.offsetHeight+'px');
    render();
  }
  display(0);
  resize();
  addEventListener('scroll',render,{passive:true});
  addEventListener('resize',resize);
  reduced.addEventListener('change',resize);
}
