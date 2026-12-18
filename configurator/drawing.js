// Coordinates are schematic. The cable meets every profile at (0,60).
const styles={
 N:[1,'grip',5], '4.3-10':[1.06,'hex',4],'7-16':[1.22,'hex',6],
 SMA:[.76,'hex',5],TNC:[.91,'grip',7],BNC:[.89,'bayonet',2],
 QMA:[.74,'snap',3],QN:[1,'snap',4]
};
function profile(x,left=false,heat=false){
 const path=d=>'<path d="'+d+'"/>', oval=(cx,rx,ry,fill='white')=>'<ellipse cx="'+cx+'" cy="60" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>';
 const band=(a,b,r)=>path(`M${a} ${60-r} H${b} v${2*r} H${a} q-12 ${-r} 0 ${-2*r}Z`)+oval(b,r*.31,r);
 const lines=(a,n,step,r)=>Array.from({length:n},(_,i)=>path(`M${a+i*step} ${60-r}q-10 ${r} 0 ${2*r}`)).join('');
 let art=path('M7 51H75V69H7Q-7 60 7 51Z');
 if(!x) art='<path d="M62 39H151Q167 60 151 81H62Z" fill="#eef5ff" stroke="#8298b2" stroke-width="1.6" vector-effect="non-scaling-stroke"/>';
 else if(x.id==='OPEN') art=band(6,110,8)+oval(110,1.6,5)+oval(110,.7,2,'#223952');
 else{
 const [type,reverse]=x.type.split('-reverse'),[s,style,n]=styles[type];
 const plug=x.gender==='male',pin=plug!==Boolean(reverse);
 const angle=x.shape==='Угловой',panel=x.shape==='Панельный';
 art+=band(14,66,12)+lines(21,2,5,12)+band(54,83,16);
 if(heat)art+=path('M7 49H12L19 45H50V75H19L12 71H7Q-7 60 7 49Z').replace('/>',' fill="#b2cff7"/>');
 if(angle)art+=path('M59 44H69V20H99V76H59Q50 60 59 44Z')+oval(80,10,10,'#e3edf7')+path('M74 64L86 56');
 else art+=band(72,112,19);
 let face=band(89,132,18);
 if(panel)face+=band(96,105,45)+path('M96 23h7M96 97h7')+band(106,114,31);
 if(plug){
 if(style==='hex')face+=path('M119 26H164L174 42V78L164 94H119L109 78V42Z')+path('M109 42H157L164 26M109 78H157L164 94M157 42V78')+band(163,176,30);
 else if(style==='snap')face+=band(114,147,28)+lines(122,n,6,28)+band(148,155,30)+band(156,176,23);
 else face+=band(112,149,31)+lines(120,type==="TNC"?8:6,type==="TNC"?3.7:5,31)+band(151,176,27)+(style==='bayonet'?path('M155 42v16h10v-6h10M155 78h10v-6h10') :lines(159,2,6,27));
 }else{
 face+=band(116,124,26)+band(127,176,21);
 if(style==='bayonet')face+=path('M146 39V32H154V39M146 81V88H154V81')+oval(150,4,5);
 else if(style==='snap')face+=band(140,148,23)+band(164,170,23);
 else face+=lines(139,n,5,21);
 }
 const radius=plug?(style==='hex'?30:style==='snap'?23:27):21;
 face+=oval(176,radius*.33,radius)+oval(176,radius*.26,radius-5,'#e2ecf7')+oval(175,4,11);
 face+=pin?path('M175 57H189Q195 60 189 63H175Z'):oval(176,1.9,5,'#253e59');
 art+='<g transform="'+(angle?'translate(0 -32) ':'')+'translate(92 60) scale('+s+') translate(-92 -60)">'+face+'</g>';
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 226 160" aria-hidden="true"><g transform="${left?'translate(226 20) scale(-1 1)':'translate(0 20)'}" fill="white" stroke="#213b56" stroke-width="2.2" stroke-linejoin="round">${art}</g></svg>`;
}
function wire(selected){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 16" preserveAspectRatio="none" style="height:100%" aria-hidden="true"><path d="M0 0.8H100V15.2H0Z" fill="${selected?'#b5cff3':'none'}" stroke="${selected?'#213b56':'#8298b2'}" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`
}
function caption(x){return !x?'Выбрать':x.id==='OPEN'?'Открытый конец':x.type+' '+(x.gender==='male'?'вилка':'розетка')}
function draw(){
 const {a,b,cable}=state;
 const node=(id,title,img,label)=>`<button type="button" data-focus="${id}"><span>${title}</span>${img}<small>${label}</small></button>`;
 const heat=$('heatshrink').checked;
 $('diagram').innerHTML=node('connectorA','Разъём A',profile(a,true,heat),caption(a))+node('cable',lengthLabel(),wire(cable),cable?.name||'Выбрать кабель')+node('connectorB','Разъём B',profile(b,false,heat),caption(b));
 const svg=$('diagram').querySelectorAll('svg');
 // Tuck both ends of the wire underneath the curved ferrules.
 const scale=parseFloat(getComputedStyle(svg[0]).width)/226;
 const start=scale*(a?7:64),end=scale*(b?7:64);
 svg[1].style.pointerEvents='none';
 svg[1].style.width='calc(100% + '+(start+end)+'px)';
 svg[1].style.marginLeft=-start+'px';
 for(const i of [0,2])svg[i].parentElement.style.zIndex=1;
 svg[1].style.height=scale*16+'px';
}
window.addEventListener('resize',draw);
