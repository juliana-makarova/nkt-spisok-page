// A4 pages with embedded JPEGs keep Cyrillic fonts independent of PDF viewers.
function pdf(pages){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>'];
 pages.forEach((image,i)=>{
 const j=3+i*3,cmd='q 595 0 0 842 0 0 cm /Pic Do Q';
 objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Pic ${j+2} 0 R >> >> /Contents ${j+1} 0 R >>`,
 `<< /Length ${cmd.length} >>\nstream\n${cmd}\nendstream`,
 `<< /Type /XObject /Subtype /Image /Width 1488 /Height 2105 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n${image}\nendstream`);
 });
 let body='%PDF-1.4\n',xref='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
 objects.forEach((o,i)=>{xref+=String(body.length).padStart(10,'0')+' 00000 n \n';body+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 body+=xref+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+body.length+'\n%%EOF';
 return new Blob([Uint8Array.from(body,c=>c.charCodeAt(0))],{type:'application/pdf'})
}
async function downloadSpec(){
 if(!paramsValid())return;
 const {a,b,cable}=state,heat=$('heatshrink').checked,code=$('assemblyCode').textContent;
 const canvas=document.createElement('canvas');canvas.width=1488;canvas.height=2105;
 const g=canvas.getContext('2d'),pages=[];
 const save=()=>pages.push(atob(canvas.toDataURL('image/jpeg',.94).split(',')[1]));
 const ink='#17344f',blue='#285bb0';
 function label(str,x,y,size=30,color=ink,bold=false,max=1300){
 g.font=(bold?'bold ':'')+size+'px Arial';g.fillStyle=color;g.fillText(str,x,y,max)
 }
 function start(){
 g.fillStyle='white';g.fillRect(0,0,1488,2105);
 label('НКТ     /     '+new Date().toLocaleDateString('ru-RU'),94,94,28,blue,true);
 label('Спецификация кабельной сборки',94,180,55,ink,true);
 label('№ '+code,94,254,36,blue,true);
 label('НКТ     •     '+(pages.length+1),94,2035,24,blue);
 }
 start();
 const desc=x=>caption(x)+(x.id==='OPEN'?'':' · '+x.name);
 const rows=[['Кабель',cable.name],['Разъём A',desc(a)],['Разъём B',desc(b)],['Термоусадка',heat?'Да':'Нет'],['Маркировка',$('reviewMarking').textContent],['Длина',$('summaryLength').textContent],['Рабочая частота',$('summaryFrequency').textContent],...[...$('results').children].map(r=>[r.firstChild.textContent,r.lastChild.textContent]),['Тестирование',$('reviewTests').textContent],['Дополнительные тесты',$('reviewExtraTests').textContent]];
 g.fillStyle='#edf5ff';g.fillRect(94,309,1300,320);
 g.fillStyle=ink;g.fillRect(412,461,664,20);g.fillStyle='#b5cff3';g.fillRect(412,464,664,14);
 label('L = '+$('summaryLength').textContent,645,415,30);
 label(caption(a),140,595,26);label(caption(b),1030,595,26);
 await Promise.all([a,b].map(async(x,i)=>{
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(profile(x,!i,heat));
 await img.decode();g.drawImage(img,i?1068:138,371,282,200)
 }));
 let y=710;
 for(const [key,value] of rows){
 let line='',title=key;
 function flush(){
 if(y>1950){save();start();y=350}
 label(title,94,y,28,blue,false,465);label(line,580,y,30,ink,false,810);
 title='';line='';y+=42
 }
 g.font='30px Arial';
 for(const ch of value){if(ch==='\n'||g.measureText(line+ch).width>800)flush();if(ch!=='\n')line+=ch}
 flush();g.fillStyle='#d7e1ed';g.fillRect(94,y-15,1300,2);y+=35;
 }
 save();
 const link=document.createElement('a');link.href=URL.createObjectURL(pdf(pages));link.download='Спецификация кабельной сборки '+code.replaceAll('/','-')+'.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
