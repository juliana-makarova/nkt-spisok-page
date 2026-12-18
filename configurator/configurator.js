const {connectors,cables}=window.NKT_CATALOG;
const state={a:null,b:null,cable:null,step:0,maxStep:0};
const $=id=>document.getElementById(id);
const unique=field=>[...new Set(connectors.filter(x=>x.id!=='OPEN').map(x=>x[field]))];
function fillSelect(id,items){$(id).insertAdjacentHTML('beforeend',items.map(x=>`<option value="${x}">${x}</option>`).join(''))}
for(const side of ['A','B'])fillSelect('type'+side,unique('type'));
function frequencyValue(){return $('frequency').value==='custom'?Number($('customFrequency').value)||0:Number($('frequency').value)||0}
function cableSupportsFrequency(cable){const f=frequencyValue();return !f||!((cable.minFrequencyMHz!=null&&f<cable.minFrequencyMHz)||(cable.maxFrequencyMHz!=null&&f>cable.maxFrequencyMHz))}
function inGroup(x){
 return x.id==='OPEN'||[state.a,state.b,state.cable].every(y=>!y||y.id==='OPEN'||x.group===y.group)
}
// Photos represent product families. Never substitute another polarity or form.
// Original width, height and product bounds (left, top, width, height).
const photoBounds = {
  "eupen/43-10-female-straight-assembly.png": [419, 294, 51, 38, 301, 245],
  "eupen/43-10-male-straight-assembly.png": [289, 306, 21, 50, 247, 211],
  "eupen/7-16-female-straight-assembly.png": [1416, 743, 554, 225, 278, 242],
  "eupen/7-16-male-straight-assembly.png": [1416, 743, 502, 238, 285, 226],
  "eupen/n-female-straight-assembly.png": [1416, 743, 500, 241, 338, 254],
  "eupen/n-male-right-angle-assembly.png": [1416, 743, 468, 216, 337, 315],
  "eupen/n-male-straight-assembly.png": [1416, 743, 511, 201, 322, 239],
  "hs/43-10-female-straight-assembly.webp": [410, 223, 9, 12, 401, 205],
  "hs/43-10-male-right-angle-assembly.webp": [410, 224, 21, 62, 389, 151],
  "hs/43-10-male-straight-assembly.webp": [256, 217, 9, 21, 247, 180],
  "hs/43-10-male-straight-crimp.webp": [410, 230, 141, 74, 136, 95],
  "hs/7-16-female-straight-assembly.webp": [410, 230, 132, 63, 151, 108],
  "hs/7-16-male-right-angle-assembly.webp": [410, 230, 157, 54, 85, 129],
  "hs/7-16-male-right-angle-solder.webp": [410, 230, 134, 56, 109, 120],
  "hs/7-16-male-straight-assembly.webp": [410, 230, 128, 69, 156, 106],
  "hs/7-16-male-straight-crimp.webp": [410, 230, 150, 75, 134, 95],
  "hs/bnc-female-panel-crimp.webp": [410, 230, 106, 59, 205, 120],
  "hs/bnc-male-right-angle-solder.webp": [410, 230, 121, 36, 139, 156],
  "hs/bnc-male-straight-crimp.webp": [650, 365, 155, 82, 363, 203],
  "hs/n-female-panel-crimp.png": [650, 365, 183, 93, 314, 190],
  "hs/n-female-straight-assembly.webp": [410, 230, 90, 49, 236, 134],
  "hs/n-female-straight-crimp.webp": [410, 230, 94, 66, 210, 116],
  "hs/n-male-right-angle-assembly.webp": [410, 230, 139, 35, 105, 166],
  "hs/n-male-right-angle-solder.webp": [410, 230, 136, 34, 102, 164],
  "hs/n-male-straight-assembly.webp": [410, 230, 96, 44, 233, 138],
  "hs/n-male-straight-crimp.webp": [410, 230, 123, 61, 191, 122],
  "hs/qma-female-straight-solder.webp": [410, 230, 98, 63, 226, 121],
  "hs/qma-male-right-angle-solder.webp": [410, 230, 131, 46, 107, 146],
  "hs/qma-male-straight-solder.webp": [650, 365, 167, 91, 328, 188],
  "hs/qn-female-panel-solder.webp": [410, 230, 106, 66, 197, 105],
  "hs/qn-male-right-angle-solder.webp": [410, 230, 134, 50, 120, 131],
  "hs/qn-male-straight-crimp.webp": [410, 230, 114, 55, 186, 110],
  "hs/qn-male-straight-solder.webp": [410, 230, 119, 61, 180, 111],
  "hs/sma-female-straight-crimp.webp": [410, 230, 91, 49, 243, 125],
  "hs/sma-male-right-angle-solder.webp": [410, 230, 138, 36, 107, 166],
  "hs/sma-male-straight-crimp.webp": [410, 231, 79, 40, 263, 152],
  "hs/tnc-female-panel-crimp.webp": [410, 230, 87, 48, 250, 134],
  "hs/tnc-female-straight-crimp.webp": [410, 230, 92, 46, 242, 132],
  "hs/tnc-male-right-angle-assembly.webp": [410, 230, 138, 30, 107, 174],
  "hs/tnc-male-right-angle-solder.webp": [410, 230, 118, 35, 140, 159],
  "hs/tnc-male-straight-crimp.webp": [410, 230, 100, 51, 232, 137]
};
const photoFiles = Object.keys(photoBounds);
function cardPhoto(x){
 if(x.id==='OPEN')return '<span class="choice-image" aria-hidden="true">CUT</span>';
 const maker=x.manufacturer==='Eupen'?'eupen':'hs';
 const type=x.type.toLowerCase().replace('4.3-10','43-10');
 const shape={'Прямой':'straight','Угловой':'right-angle','Панельный':'panel'}[x.shape];
 const mount={'Обжим':'crimp','Пайка + обжим':'solder','Сборка':'assembly'}[x.mount];
 const prefix=maker+'/'+type+'-'+x.gender+'-'+shape+'-';
 const file=photoFiles.find(f=>f.startsWith(prefix+mount+'.'))||photoFiles.find(f=>f.startsWith(prefix));
 if(!file)return '<span class="choice-image" style="display:grid;place-items:center;color:#60728b;font-size:12px">Нет фото</span>';
 return thumbnail(file,caption(x)+", "+x.shape.toLowerCase());
}
function thumbnail(file,label){
 const [w,h,x,y,bw,bh]=photoBounds[file];
 const scale=Math.min(78/bw,58/bh);
 const width=100*w*scale/92;
 const tx=-100*(x+bw/2)/w,ty=-100*(y+bh/2)/h;
 return `<span class="choice-image" style="position:relative;overflow:hidden;display:block"><img style="position:absolute;left:50%;top:50%;max-width:none;width:${width}%;height:auto;transform:translate(${tx}%,${ty}%)" loading="lazy" src="../assets/configurator/connectors/${file}" alt="Фото серии ${label}" title="Фото серии, детали монтажа могут отличаться"></span>`;
}
function renderConnectors(side){
 const p=side.toUpperCase();
 const items=connectors.filter(x=>x.id==='OPEN'?side==='b':inGroup(x)&&['type','gender','shape','mount'].every(key=>!$(key+p).value||$(key+p).value===x[key]));
 if(side==='b')items.unshift(items.pop());
 $('list'+p).innerHTML=items.map(x=>`<button type="button" class="choice choice-product ${x===state[side]?'selected':''}" data-side="${side}" data-id="${x.id}">${cardPhoto(x)}<span><strong>${x.name}</strong><small>${x.id==='OPEN'?'CUT':caption(x)+' · '+x.shape+' · '+x.mount}</small></span><b>${x===state[side]?'Снять выбор':x.id==='OPEN'?'Выбрать':x.manufacturer+' · '+x.group}</b></button>`).join('')||'<p>Нет совпадений. Измените фильтры или сбросьте конфигурацию.</p>';
}
function renderCables(){
 const f=frequencyValue(),bad=f>18000||($('frequency').value==='custom'&&f<=0);
 const items=cables.filter(x=>inGroup(x)&&cableSupportsFrequency(x));
 $('cableType').innerHTML='<option value="">Выберите</option>'+items.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');
 $('cableType').value=state.cable?.id||'';
 $('listCable').innerHTML=items.map(x=>`<button type="button" class="choice choice-product ${x===state.cable?'selected':''}" data-cable="${x.id}"><span><strong>${x.name}</strong><small>${x.manufacturer} · ${x.group}</small></span><b>${x===state.cable?'Снять выбор':x.size}</b></button>`).join('')||'<p>Нет подходящих кабелей. Измените частоту или выбор разъёмов.</p>';
 $('frequencyFilterNote').classList.toggle('error',bad);
 $('frequencyFilterNote').textContent=bad?'Частота недоступна. Введите значение больше 0 и до 18 000 МГц включительно.':'Доступно кабелей: '+items.length+'. Учитываются кабельная группа и частота.';
}
function selectConnector(side,id){
 state[side]=state[side]?.id===id?null:connectors.find(x=>x.id===id);
 renderAll()
}
function selectCable(id){state.cable=cables.find(x=>x.id===id)||null;renderAll()}
function lengthMeters(){return (Number($('length').value)||0)*({m:1,cm:.01,mm:.001}[$('lengthUnit').value])}
function lengthLabel(){return `${$('length').value||0} ${$('lengthUnit').selectedOptions[0].textContent}`}
function componentsValid(){return Boolean(state.a&&state.b&&state.cable&&frequencyValue()>0&&frequencyValue()<=18000&&cableSupportsFrequency(state.cable)&&inGroup(state.cable))}
function paramsValid(){const l=lengthMeters();return componentsValid()&&l>=state.cable.minLengthMeters&&l<=state.cable.maxLengthMeters}
function selectedTests(){return [...document.querySelectorAll('[name="test"]:checked')].map(x=>x.value)}
function marks(){return ['A','Cable','B'].map(k=>$('marking'+k).value.trim())}
// The daily feed may already contain tomorrow's rate after publication in Moscow.
const moscowDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date());
let exchange=null, pending=false, checkedDay='';
function effectiveRate(data,today){
 const euro=data.Valute.EUR;
 const latest=data.Date.slice(0,10);
 const future=latest>today;
 const date=future?data.PreviousDate.slice(0,10):latest;
 const rate=(future?euro.Previous:euro.Value)/euro.Nominal;
 const age=(Date.parse(today)-Date.parse(date))/86400000;
 if(!Number.isFinite(age)||age<0||age>14||!(rate>0&&Number.isFinite(rate))||euro.CharCode!=='EUR')throw Error('Invalid EUR rate');
 return {date,rate};
}
async function refreshRate(){
 if(pending)return;
 pending=true;
 const day=moscowDay();
 if(checkedDay!==day)exchange=null;
 checkedDay=day;
 updateSummary();
 try{
  const response=await fetch('https://www.cbr-xml-daily.ru/daily_json.js',{cache:'no-store',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error('Rate unavailable');
  exchange=effectiveRate(await response.json(),day);
 }catch{exchange=null}
 finally{pending=false;updateSummary()}
}
function rubles(eur){
 return exchange&&eur!=null?Math.round(eur*exchange.rate*100)/100:null
}
function showPrice(calc){
 const amount=rubles(calc?.eur);
 $('price').textContent=amount!==null?amount.toLocaleString('ru-RU',{style:'currency',currency:'RUB'}):pending&&calc?.eur!=null?'Загрузка…':'По запросу';
 const note=$('price').nextElementSibling;
 note.textContent=calc?.eur==null?'Нет цены в прайсе':exchange?'Курс ЦБ РФ на '+exchange.date.split('-').reverse().join('.')+' · 1 € = '+exchange.rate.toFixed(4).replace('.',',')+' ₽':pending?'Получаем курс ЦБ РФ':'Курс ЦБ РФ недоступен. ';
 if(calc?.eur!=null&&!pending&&!exchange){
  const retry=document.createElement('button');retry.type='button';retry.className='link-button';retry.textContent='Повторить';retry.onclick=refreshRate;note.append(retry);
 }
}
function calculate(){
 const {a,b,cable:c}=state,L=lengthMeters(),f=frequencyValue(),r=window.rates;
 const mass=c.kg*L+a.kg+b.kg;
 const cableLoss=(c.A*Math.sqrt(f)+c.B*f)*L;
 const connectorLoss=(b.id==='OPEN' ? .05 : .1)*Math.sqrt(f/1000);
 const labor=Math.max(r[a.mount.toLowerCase()],b.id==='OPEN'?0:r[b.mount.toLowerCase()]);
 const eur=[a,b,c].some(x=>x.id!=='OPEN'&&r[x.id]==null)?null:
 r[c.id]*L+r[a.id]+(b.id==='OPEN'?0:r[b.id])+labor+($('heatshrink').checked?r.TFD:0)+marks().filter(Boolean).length*r['Маркировка'];
 return {mass,cableLoss,connectorLoss,total:cableLoss+connectorLoss,eur}
}
function updateRequiredBlocks(){const l=lengthMeters(),lengthOk=Boolean(state.cable)&&l>=state.cable.minLengthMeters&&l<=state.cable.maxLengthMeters;const missing={connectorA:!state.a,cable:!state.cable||frequencyValue()<=0||frequencyValue()>18000,connectorB:!state.b,assemblyParameters:!lengthOk};Object.entries(missing).forEach(([id,bad])=>{$(id).classList.toggle('required-missing',bad);$(id).setAttribute('aria-invalid',String(bad))})}
function goToStep(step){if(step>state.maxStep)return;state.step=step;document.querySelectorAll('.step-panel').forEach(x=>x.classList.toggle('active',Number(x.dataset.panel)===step));document.querySelectorAll('.stepper li').forEach((x,i)=>{x.classList.toggle('active',i===step);x.classList.toggle('completed',i<step);x.querySelector('button').disabled=i>state.maxStep});$('finalActions').hidden=step!==2;$('summaryGate').hidden=step===2;updateSummary();document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'})}
function updateNavigation(){const c=componentsValid(),p=paramsValid();document.querySelector('[data-next="1"]').disabled=!c;document.querySelector('[data-next="2"]').disabled=!p;state.maxStep=p?2:c?1:0;document.querySelectorAll('.stepper button').forEach((b,i)=>b.disabled=i>state.maxStep)}
const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:6});
function updateSummary(){
 const {a,b,cable:c}=state,valid=paramsValid(),tests=selectedTests(),heat=$('heatshrink').checked;
 const opt=[heat&&'Термоусадка',...tests,marks().some(Boolean)&&'Маркировка',$('extraTests').value.trim()&&'Дополнительные тесты',$('comment').value.trim()&&'Комментарий'].filter(Boolean);
 const put=(id,v)=>$(id).textContent=v||'–';
 put('summaryOptions',opt.join(', ')||'Без дополнительных опций');
 put('summaryA',a?.name);put('summaryB',b?.name);put('summaryCable',c?.name);
 put('summaryLength',fmt(lengthMeters())+' м');put('summaryFrequency',frequencyValue()&&fmt(frequencyValue())+' МГц');
 put('reviewMarking',marks().map((m,i)=>m&&['A','Кабель','B'][i]+': '+m).filter(Boolean).join(' · ')||'Нет');
 put('reviewTests',tests.join(', ')||($('extraTests').value.trim()?'Дополнительные тесты':'Без тестирования'));
 put('reviewExtraTests',$('extraTests').value.trim());put('reviewComment',$('comment').value.trim());
 put('reviewDocuments','Спецификация кабельной сборки');
 const mm=Number((lengthMeters()*1000).toFixed(6));
 put('assemblyCode',[c?.code||'…',a?.code||'…',b?.code||'…',mm+'mm',...(heat?['TFD']:[])].join('/'));
 put('draft',a&&b&&c?'Артикул сборки':'Предварительный артикул');
 const calc=valid?calculate():null;
 $('results').innerHTML=[['Волновое сопротивление','50 Ом'],...['Масса сборки','Потери на кабеле','Потери на разъёмах','Потери на сборке'].map((label,i)=>[label,calc?fmt(calc[['mass','cableLoss','connectorLoss','total'][i]])+(i?' дБ':' кг'):'–'])].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
 showPrice(calc);
 const status=$('status');status.className='status '+(valid?'valid':'warning');
 status.querySelector('span').textContent=valid?'Обязательные данные заполнены':componentsValid()?'Проверьте длину сборки':frequencyValue()>18000?'Частота недоступна':'Выберите разъёмы, частоту и кабель';
 if(c){
 const scale={m:1,mm:1000,cm:100}[$('lengthUnit').value];
 $('length').min=c.minLengthMeters*scale;$('length').max=c.maxLengthMeters*scale;
 $('bounds').classList.toggle('error',!valid);
 put('bounds',(valid?'Допустимая длина':'Длина вне диапазона')+' от '+fmt(c.minLengthMeters)+' до '+fmt(c.maxLengthMeters)+' м');
 }
 draw();
 $('addToCart').disabled=!(valid&&state.step===2);$('cableDatasheet').disabled=!state.cable;updateRequiredBlocks();updateNavigation();history.replaceState(null,'','#'+new URLSearchParams({a:state.a?.id||'',c:state.cable?.id||'',b:state.b?.id||'',l:$('length').value,u:$('lengthUnit').value,f:frequencyValue()||'',s:state.step}).toString());
}
function renderAll(){renderConnectors('a');renderConnectors('b');renderCables();updateSummary()}
document.addEventListener('click',e=>{const c=e.target.closest('.choice');if(c?.dataset.side)selectConnector(c.dataset.side,c.dataset.id);if(c?.dataset.cable)selectCable(state.cable?.id===c.dataset.cable?"":c.dataset.cable);const n=e.target.closest('[data-focus]');if(n&&state.step)goToStep(0);if(n)$(n.dataset.focus).scrollIntoView({behavior:'smooth',block:'center'});const next=e.target.closest('[data-next]');if(next&&!next.disabled)goToStep(Number(next.dataset.next));const prev=e.target.closest('[data-prev]');if(prev)goToStep(Number(prev.dataset.prev));const tab=e.target.closest('[data-step]');if(tab&&!tab.disabled)goToStep(Number(tab.dataset.step))});
['typeA','genderA','shapeA','mountA','typeB','genderB','shapeB','mountB'].forEach(id=>$(id).addEventListener('change',()=>{const side=id.endsWith('A')?'a':'b';if(state[side])state[side]=null;renderAll()}));$('cableType').addEventListener('change',()=>selectCable($('cableType').value));
function frequencyChanged(){if(state.cable&&!cableSupportsFrequency(state.cable))state.cable=null;renderAll()}
$('frequency').addEventListener('change',()=>{$('customFrequencyWrap').hidden=$('frequency').value!=='custom';frequencyChanged()});['length','lengthUnit','markingA','markingCable','markingB','heatshrink','extraTests','comment'].forEach(id=>$(id).addEventListener('input',updateSummary));$('customFrequency').addEventListener('input',frequencyChanged);document.querySelectorAll('[name="test"]').forEach(x=>x.addEventListener('change',updateSummary));
$('resetButton').addEventListener('click',()=>{state.a=state.b=state.cable=null;state.step=state.maxStep=0;$('configForm').reset();$('customFrequencyWrap').hidden=true;renderAll();goToStep(0)});$('printButton').addEventListener('click',downloadSpec);
$('addToCart').addEventListener('click',()=>{const request={code:$('assemblyCode').textContent,a:state.a,b:state.b,cable:state.cable,length:lengthLabel(),frequency:frequencyValue(),heatshrink:$("heatshrink").checked,calculations:calculate(),priceRub:rubles(calculate().eur),exchange,marking:{a:$('markingA').value,cable:$('markingCable').value,b:$('markingB').value},tests:selectedTests(),extraTests:$('extraTests').value,comment:$('comment').value};localStorage.setItem('nkt-demo-cart',JSON.stringify(request));$('cartCount').textContent='1';$('cartContent').innerHTML=`<strong>${$('assemblyCode').textContent}</strong><p>${state.a.name} · ${state.cable.name} · ${state.b.name}<br>${lengthLabel()} · ${frequencyValue()} МГц</p><p>Все параметры сохранены вместе с конфигурацией.</p>`;$('cartDialog').showModal()});
$('cableDatasheet').addEventListener('click',()=>{if(!state.cable)return;$('infoContent').innerHTML=`<p><strong>${state.cable.name}</strong></p><p>${state.cable.manufacturer} · ${state.cable.size} · кабельная группа ${state.cable.group}</p><p>Диапазон: ${state.cable.size} · Масса: ${fmt(state.cable.kg)} кг/м · 50 Ом</p><p class="data-note">Официальный технический файл пока не добавлен в проектные материалы.</p>`;$('infoDialog').showModal()});$('cartButton').addEventListener('click',()=>{$('cartContent').innerHTML=localStorage.getItem('nkt-demo-cart')?'В корзине сохранена одна демонстрационная конфигурация со всеми параметрами запроса.':'Корзина пока пуста.';$('cartDialog').showModal()});document.querySelectorAll('.dialog-close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
function loadHash(){const p=new URLSearchParams(location.hash.slice(1));if(p.get('a'))state.a=connectors.find(x=>x.id===p.get('a'))||null;if(p.get('b'))state.b=connectors.find(x=>x.id===p.get('b'))||null;if(p.get('c'))state.cable=cables.find(x=>x.id===p.get('c'))||null;if(p.get('l'))$('length').value=p.get('l');if(p.get('u'))$('lengthUnit').value=p.get('u');if(p.get('f')){$('frequency').value=[...$('frequency').options].some(x=>x.value===p.get('f'))?p.get('f'):'custom';if($('frequency').value==='custom'){$('customFrequency').value=p.get('f');$('customFrequencyWrap').hidden=false}}
 if(state.a?.id==='OPEN')state.a=null;
 if(state.b&&state.b.id!=='OPEN'&&state.a&&state.a.group!==state.b.group)state.b=null;
 if(state.cable&&(!inGroup(state.cable)||!cableSupportsFrequency(state.cable)))state.cable=null;
 $('cartCount').textContent=localStorage.getItem('nkt-demo-cart')?'1':'0';renderAll();
 goToStep(Math.max(0,Math.min(parseInt(p.get('s'))||0,state.maxStep)))
}
loadHash();
refreshRate();
setInterval(()=>{if(!document.hidden&&(checkedDay!==moscowDay()||!exchange))refreshRate()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&checkedDay!==moscowDay())refreshRate()});
