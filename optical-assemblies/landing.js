const tabs = document.querySelectorAll('[data-series]');

tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => item.classList.toggle('active', item === tab));
  tabs.forEach(item => item.setAttribute('aria-selected', item === tab ? 'true' : 'false'));
  document.querySelectorAll('.series-panel').forEach(panel => {
    const active = panel.id === tab.dataset.series;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
}));

document.querySelectorAll('[data-slider]').forEach(slider => {
  const slides = [...slider.querySelectorAll('.slide-placeholder')];
  const counter = slider.querySelector('[data-counter]');
  let current = 0;
  const show = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === current));
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  slider.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  slider.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
});

const fileInput = document.querySelector('#fileInput');
fileInput.addEventListener('change', () => {
  document.querySelector('#fileName').textContent = fileInput.files[0]?.name || 'Прикрепить техническое задание или схему';
});

const dialog = document.querySelector('#successDialog');
document.querySelector('#requestForm').addEventListener('submit', event => {
  event.preventDefault(); dialog.showModal();
});
dialog.querySelectorAll('button').forEach(button => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const documentDialog = document.querySelector('#documentDialog');
document.querySelectorAll('[data-document]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#documentTitle').textContent = `Даташит ${link.dataset.document}`;
  documentDialog.showModal();
}));
documentDialog.querySelectorAll('button').forEach(button => button.addEventListener('click', () => documentDialog.close()));
documentDialog.addEventListener('click', event => { if (event.target === documentDialog) documentDialog.close(); });

const menu = document.querySelector('.menu-button');
menu.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.site-header nav a').forEach(link => link.addEventListener('click', () => document.body.classList.remove('menu-open')));

{
  const project=document.querySelector('#project');
  const quote=document.querySelector('#quote');
  const form=quote.querySelector('form');
  const {brief,spec}=form.elements;
  brief.onchange=()=>quote.querySelector('.file-field strong').textContent=brief.files[0]?.name||'Прикрепить ТЗ';
  quote.querySelector('.dialog-close').onclick=()=>quote.close();
  quote.onclick=e=>{if(e.target===quote)quote.close()};
  form.onsubmit=e=>{
    e.preventDefault();
    quote.close();
    dialog.showModal();
  };
  const length=project.querySelector('[inputmode=decimal]');
  const choices={
    'Соединитель A':['ODC','OFC','LC'],
    'Соединитель B':['ODC','OFC','LC'],
    'Кабель':['Бронированный','Без брони'],
    'Розетки и ответвления':['Розетка ODC, 2 × LC','Розетка ODC, 4 × LC','Розетка OFC','Без ответвлений']
  };
  const details=[...project.querySelectorAll('[data-detail-name]')].map(input=>{
    const name=input.dataset.detailName;
    const side=input.closest('.ends') ? name.slice(-1)+' · ' : '';
    const wrap=document.createElement('span');
    wrap.className='spec-choice';
    const select=document.createElement('select');
    select.setAttribute('aria-label',name);
    select.add(new Option(side?'Сторона '+name.slice(-1):'Выбрать',''));
    for(const value of choices[name])select.add(new Option(side+value,value));
    select.add(new Option(side?'Другой':'Свой вариант','custom'));
    input.replaceWith(wrap);
    wrap.append(select,input);
    input.placeholder=side+'Укажите';
    input.setAttribute('aria-label',name+' — свой вариант');
    const sync=()=>{input.hidden=select.value!=='custom'};
    select.addEventListener('change',sync);
    sync();
    return ()=> {
      const value=select.value==='custom'?input.value.trim():select.value;
      return value && name+' — '+value;
    };
  });
  const selected=key=>project.querySelector('[data-spec="'+key+'"] [aria-pressed=true]')?.textContent;
  for(const button of project.querySelectorAll('button')){
    button.setAttribute('aria-pressed','false');
    button.onclick=()=>{
      const active=button.getAttribute('aria-pressed')==='true';
      for(const item of button.parentElement.children)item.setAttribute('aria-pressed',item===button&&!active);
    };
  }
  let previous;
  length.oninput=()=>length.setCustomValidity('');
  for(const link of project.querySelectorAll('a'))link.onclick=e=>{
    const meters=length.value.trim().replace(',','.');
    if(meters&&(!/^\d+(\.\d+)?$/.test(meters)||Number(meters)<=0)){
      e.preventDefault();
      length.setCustomValidity('Укажите длину в метрах больше нуля.');
      length.reportValidity();
      return;
    }
    e.preventDefault();
    const summary=[
      selected('fibers')&&selected('fibers')+(['2','4'].includes(selected('fibers'))?' волокна':' волокон'),
      selected('type'),meters&&meters.replace('.',',')+' м',
      selected('route')&&selected('route').toLowerCase()+' прокладка',
      ...details.map(read=>read().replace(/^Соединитель /,'').replace(/^(Кабель|Розетки и ответвления) — /,''))
    ].filter(Boolean).join(', ');
    if(previous!==summary)spec.value=summary;
    previous=summary;
    quote.showModal();
    quote.scrollTop=0;
  };
}
