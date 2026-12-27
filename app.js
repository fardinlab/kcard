'use strict';
const $=id=>document.getElementById(id), card=$('card'), ctx=card.getContext('2d'), photoInput=$('photo');
const defaults={name:'YOUR NAME',position:'Team Member',jobType:'—',department:'—',employeeId:'—',phone:'—',email:'—'};
let layout='landscape',color='green',portrait=null,photoVersion=0,toastTimer,role='custom',signatureOriginal=null,signatureArt=null,signatureVersion=0;
const roles={
 founder:{position:'Founder',department:'Executive Leadership',card:'FOUNDER ID',duty:false},
 ceo:{position:'Chief Executive Officer (CEO)',department:'Executive Leadership',card:'CEO ID',duty:false},
 cashier:{position:'Cashier',department:'Cash & Accounts',card:'STAFF ID',duty:true},
 support:{position:'Customer Service & Market Support',department:'Customer Service',card:'STAFF ID',duty:true},
 manager:{position:'Manager',department:'Management',card:'MANAGEMENT ID',duty:false},
 custom:{position:'',department:'',card:'TEAM ID',duty:false}
};
const logo=new Image();logo.src='assets/logo.png';logo.onload=draw;
const font='Inter, "Noto Sans Bengali", system-ui, sans-serif';
const vals=()=>Object.fromEntries(Object.keys(defaults).map(k=>[k,$(k).value.trim()||defaults[k]]));
function round(x,y,w,h,r=16){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function fill(x,y,w,h,r,c){round(x,y,w,h,r);ctx.fillStyle=c;ctx.fill()}
function stroke(x,y,w,h,r,c,width=2){round(x,y,w,h,r);ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke()}
function line(x,y,x2,y2,c,w=2){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
function txt(t,x,y,size,c,weight=500,maxWidth=Infinity,minSize=20,align='left'){ctx.fillStyle=c;ctx.textAlign=align;ctx.textBaseline='alphabetic';let s=size;ctx.font=weight+' '+s+'px '+font;while(ctx.measureText(t).width>maxWidth&&s>minSize){s--;ctx.font=weight+' '+s+'px '+font}if(ctx.measureText(t).width>maxWidth){while(t.length>1&&ctx.measureText(t+'…').width>maxWidth)t=t.slice(0,-1);t+='…'}ctx.fillText(t,x,y)}
function photo(x,y,w,h,accent){fill(x,y,w,h,18,'#0b1814');ctx.save();round(x,y,w,h,18);ctx.clip();if(portrait){const s=Math.max(w/portrait.width,h/portrait.height),dw=portrait.width*s,dh=portrait.height*s;ctx.drawImage(portrait,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}else{let g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#1c4335');g.addColorStop(1,'#07100d');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);ctx.fillStyle='#40715f';ctx.beginPath();ctx.arc(x+w/2,y+h*.38,w*.19,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(x+w/2,y+h*.84,w*.36,h*.27,0,0,Math.PI*2);ctx.fill();}ctx.restore();stroke(x,y,w,h,18,accent,2)}
function background(w,h,a){ctx.clearRect(0,0,w,h);round(0,0,w,h,24);ctx.save();ctx.clip();let g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#071a13');g.addColorStop(.55,'#090f0d');g.addColorStop(1,'#180c10');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);for(const [x,y,r,c] of [[0,0,w*.65,color==='green'?'#00de8d2b':'#ff233d26'],[w,h,w*.55,color==='green'?'#f9002e25':'#00de8d20']]){let rg=ctx.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,c);rg.addColorStop(1,'#00000000');ctx.fillStyle=rg;ctx.fillRect(0,0,w,h)}ctx.strokeStyle='#85c7a616';ctx.lineWidth=1;for(let x=-h;x<w;x+=34){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h,h);ctx.stroke()}ctx.restore();stroke(1.5,1.5,w-3,h-3,23,a,2)}
function brand(x,y,w){if(logo.complete&&logo.naturalWidth){ctx.save();round(x,y,w,w*576/1344,13);ctx.clip();ctx.drawImage(logo,x,y,w,w*576/1344);ctx.restore()}else{txt('KUBER88',x,y+48,50,'#03edaa',900,w)}}
function detail(label,value,x,y,max){txt(label,x,y,18,'#83a397',700,max);txt(value,x,y+33,28,'#f0f7f4',560,max,15)}
function duration(start,end){if(!start||!end)return null;const parse=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};return (parse(end)-parse(start)+1440)%1440}
function minutesLabel(n){if(n===null)return '—';return Math.floor(n/60)+'h'+(n%60?' '+n%60+'m':'')}
function formatTime(t){if(!t)return '—';const [h,m]=t.split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+' '+(h<12?'AM':'PM')}
function range(a,b){return (!a&&!b)?'—':formatTime(a)+' – '+formatTime(b)}
function shiftData(){return ['morning','night'].map((k,i)=>({label:i===0?'MORNING SHIFT':'NIGHT SHIFT',start:$(k+'Start').value,end:$(k+'End').value,in:$(k+'In').value,out:$(k+'Out').value}))}
function total(shifts,first,last){const values=shifts.map(s=>duration(s[first],s[last]));return values.every(v=>v===null)?null:values.reduce((a,b)=>a+(b??0),0)}
function dateLabel(){const d=$('dutyDate').value;return d?d.split('-').reverse().join('/'):'—'}
function dutyPanel(w,p,a,y){const shifts=shiftData(),x=p?43:45,pw=w-2*x,ph=p?416:301;
 fill(x,y,pw,ph,20,'#071711ee');stroke(x,y,pw,ph,20,'#376953',2);
 txt('DUTY & ATTENDANCE',x+24,y+37,p?24:27,a,800,p?pw-48:450);
 if(p){txt('DATE: '+dateLabel()+'  •  BST (UTC+6)',x+24,y+67,17,'#a3c2b5',650,pw-48)}else{txt('DATE: '+dateLabel()+'  •  BST (UTC+6)',x+pw-440,y+36,19,'#a3c2b5',650,415)}
 shifts.forEach((s,i)=>{const sy=y+(p?114:94)+(p?123:79)*i;
  if(p){txt(s.label,x+24,sy,19,a,800,pw-48);txt('SCHEDULED',x+24,sy+30,15,'#8fae9f',650);txt('CLOCK IN / OUT',x+pw/2+5,sy+30,15,'#8fae9f',650);txt(range(s.start,s.end),x+24,sy+59,22,'#fff',650,pw/2-33,15);txt(range(s.in,s.out),x+pw/2+5,sy+59,22,'#fff',650,pw/2-30,15);}
  else{txt(s.label,x+24,sy+23,20,a,800,225);txt('SCHEDULED',x+258,sy,15,'#a3bdb0',650);txt(range(s.start,s.end),x+258,sy+31,25,'#fff',650,337,16);txt('CLOCK IN / OUT',x+615,sy,15,'#a3bdb0',650);txt(range(s.in,s.out),x+615,sy+31,25,'#fff',650,pw-640,16);}
 });
 const t=total(shifts,'start','end'), actual=total(shifts,'in','out'),fy=y+ph-58;fill(x+18,fy,pw-36,42,9,'#123125');txt('SCHEDULED: '+minutesLabel(t),x+29,fy+28,p?17:21,a,800,pw/2-35,14);txt('RECORDED: '+minutesLabel(actual),x+pw/2+6,fy+28,p?17:21,'#d6e9df',700,pw/2-29,14);
}
function syncDuty(){const show=$('showDuty').checked;$('dutyFields').hidden=!show;const shifts=shiftData();$('dutyHours').textContent=minutesLabel(total(shifts,'start','end'));return show}
function setRole(r,apply=true){role=r;document.querySelectorAll('.role').forEach(b=>{const active=b.dataset.role===r;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});if(apply){if(r!=='custom'){$('position').value=roles[r].position;$('department').value=roles[r].department} $('showDuty').checked=roles[r].duty;}draw()}
// Convert handwriting on white paper into light ink for the dark card.
function processSignature(){
 if(!signatureOriginal){signatureArt=null;return;}
 const im=signatureOriginal, scale=Math.min(1,1000/Math.max(im.width,im.height)), canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(im.width*scale));canvas.height=Math.max(1,Math.round(im.height*scale));
 const c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(im,0,0,canvas.width,canvas.height);
 if($('whiteInk').checked){
  const pixels=c.getImageData(0,0,canvas.width,canvas.height), data=pixels.data,w=canvas.width,h=canvas.height;
  let transparent=0;for(let i=3;i<data.length;i+=4)if(data[i]<245)transparent++;
  const hasAlpha=transparent>data.length*.005;
  let left=w,top=h,right=-1,bottom=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4,lum=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2], opacity=hasAlpha?1:Math.max(0,Math.min(1,(232-lum)/120));
   data[i]=data[i+1]=data[i+2]=255;data[i+3]=Math.round(data[i+3]*opacity);
   if(data[i+3]>16){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
  }
  c.putImageData(pixels,0,0);
  if(right>=left){const crop=document.createElement('canvas');crop.width=right-left+1;crop.height=bottom-top+1;crop.getContext('2d').drawImage(canvas,left,top,crop.width,crop.height,0,0,crop.width,crop.height);signatureArt=crop;$('signatureError').textContent='';}
  else{signatureArt=null;$('signatureError').textContent='স্বাক্ষর দেখা যাচ্ছে না। ব্যাকগ্রাউন্ড বাদ দেওয়ার অপশন বন্ধ করে দেখুন।';}
 }else{signatureArt=canvas;$('signatureError').textContent='';}
 const thumb=$('signatureThumb');
 if(signatureArt){const image=document.createElement('img');image.alt='Signature preview';image.src=signatureArt.toDataURL('image/png');thumb.replaceChildren(image);}
 else{thumb.innerHTML='<span>✎</span>';}draw();
}
function clearSignature(){signatureVersion++;signatureOriginal=null;signatureArt=null;$('signature').value='';$('removeSignature').hidden=true;$('signatureThumb').innerHTML='<span>✎</span>';$('signatureError').textContent='';draw();}
function signatureBlock(x,y,w,h,a){
 if(!signatureArt)return;
 const s=Math.min((w-18)/signatureArt.width,(h-29)/signatureArt.height);
 const dw=signatureArt.width*s,dh=signatureArt.height*s;
 ctx.drawImage(signatureArt,x+(w-dw)/2,y+(h-29-dh)/2,dw,dh);
 line(x,y+h-23,x+w,y+h-23,'#7ca493',1);txt($('signatureType').value==='authorized'?'AUTHORIZED SIGNATURE':'SIGNATURE',x+w/2,y+h-4,15,'#b9d8c9',700,w-12,14,'center');
}
$('signature').addEventListener('change',()=>{
 const file=$('signature').files[0];if(!file)return;const version=++signatureVersion;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024){$('signatureError').textContent='JPG, PNG বা WEBP ছবি দিন (10 MB-এর কম)।';$('signature').value='';return;}
 const reader=new FileReader(); reader.onload=()=>{const im=new Image();im.onload=()=>{if(version!==signatureVersion)return;signatureOriginal=im;$('removeSignature').hidden=false;processSignature();};im.onerror=()=>{if(version===signatureVersion)$('signatureError').textContent='স্বাক্ষরের ছবিটি পড়া যায়নি।';};im.src=reader.result;};reader.onerror=()=>{if(version===signatureVersion)$('signatureError').textContent='স্বাক্ষরের ছবিটি পড়া যায়নি।';};reader.readAsDataURL(file);
});
$('whiteInk').addEventListener('change',processSignature);
$('removeSignature').addEventListener('click',clearSignature);
let qrCache={url:'',code:null};
function verificationCode(){
 const raw=$('verification').value.trim(), status=$('qrStatus');
 if(!raw){status.textContent='সঠিক verification URL দিলে QR তৈরি হবে। এটি নিজে থেকে পরিচয় যাচাই করে না।';return null}
 try{
  const u=new URL(raw);if(!['https:','http:'].includes(u.protocol)||!u.hostname||u.username||u.password||u.href.length>240)throw Error('invalid link');
  if(qrCache.url!==u.href){const q=new KuberQRCode(-1,0);q.addData(u.href);q.make();qrCache={url:u.href,code:q};}
  status.textContent='QR প্রস্তুত • লিংকটি কোম্পানির সঠিক যাচাইকরণ পেজ কি না নিশ্চিত করুন।';return qrCache.code;
 }catch(e){status.textContent='পূর্ণ http:// বা https:// verification URL দিন (সর্বোচ্চ 240 অক্ষর)। QR এখন দেখানো হবে না।';return null}
}
function officialData(){
 const issue=$('issueDate').value,until=$('validUntil').value,website=$('officialWebsite').value.trim();
 const invalid=issue&&until&&until<issue;$('validityError').textContent=invalid?'মেয়াদ ইস্যুর তারিখের আগে হতে পারবে না।':'';
 return {issue:issue?issue.split('-').reverse().join('/'):'',until:until&&!invalid?until.split('-').reverse().join('/'):'',website,qr:verificationCode()};
}
function qrDraw(q,x,y,target){
 const n=q.getModuleCount(),module=Math.max(2,Math.floor(target/(n+8))),size=(n+8)*module;
 x=Math.round(x+(target-size)/2);y=Math.round(y+(target-size)/2);ctx.fillStyle='#ffffff';ctx.fillRect(x,y,size,size);ctx.fillStyle='#000000';
 for(let row=0;row<n;row++)for(let col=0;col<n;col++)if(q.isDark(row,col))ctx.fillRect(x+(col+4)*module,y+(row+4)*module,module,module);
 return size;
}
function metadataHeight(m,p){
 const rows=(m.issue||m.until?1:0)+(m.website?1:0);
 return m.qr?Math.max(190,rows*75+12):rows?rows*75+15:0;
}
function officialBlock(m,w,p,y){
 const margin=p?50:50,rows=(m.issue||m.until?1:0)+(m.website?1:0),qSize=146,qrX=rows?w-margin-qSize:(w-qSize)/2,max=w-2*margin-(m.qr?175:0),half=(max-30)/2;
 let yy=y+16;
 if(m.issue||m.until){if(m.issue)detail('ISSUE DATE',m.issue,margin,yy,m.until?half:max);if(m.until)detail('VALID UNTIL',m.until,m.issue?margin+half+30:margin,yy,m.issue?half:max);yy+=75;}
 if(m.website)detail('OFFICIAL WEBSITE',m.website,margin,yy,max);
 if(m.qr){qrDraw(m.qr,qrX,y+4,qSize);txt('VERIFICATION QR',qrX+qSize/2,y+164,14,'#b8d2c5',700,qSize+10,12,'center');}
}
function draw(){
const show=syncDuty(),d=vals(),m=officialData(),p=layout==='portrait',w=p?720:1080,base=p?1025+(signatureArt?145:0):630,metaH=metadataHeight(m,p),metaY=base-25,h=base+metaH+(show?(p?438:323):0),a=color==='green'?'#00e6a0':'#ff4054',heading=roles[role].card+(show?' / DUTY':' CARD'),job=$('jobType').value.trim();card.width=w;card.height=h;background(w,h,a);
if(!p){
 brand(42,24,285);txt(heading,852.5,83,25,'#e1efea',800,365,18,'center');
 photo(52,174,275,313,a);
 txt('EMPLOYEE ID',52,533,17,'#91b2a5',700,275);txt(d.employeeId,52,567,29,a,800,275);
 txt(d.name,376,219,55,'#fff',850,650,24);txt(d.position,378,263,33,a,750,650,20);
 detail('DEPARTMENT',d.department,378,326,job?335:650);
 if(job)detail('JOB TYPE',job,740,326,286);
 detail('PHONE NUMBER',d.phone,378,411,signatureArt?340:650);
 detail('OFFICIAL EMAIL',d.email,378,496,signatureArt?340:650);
 if(signatureArt)signatureBlock(750,414,275,146,a);
}else{
 brand(137,27,446);txt(heading,w/2,239,25,'#e1efea',800,620,20,'center');
 photo(221,267,278,286,a);
 txt(d.name,50,611,50,'#fff',850,620,22);txt(d.position,50,657,32,a,750,620);
 detail('EMPLOYEE ID',d.employeeId,50,715,job?290:620);
 if(job)detail('JOB TYPE',job,370,715,300);
 detail('DEPARTMENT',d.department,50,790,620);
 detail('PHONE NUMBER',d.phone,50,865,620);detail('OFFICIAL EMAIL',d.email,50,940,620);
 if(signatureArt)signatureBlock(360,997,310,126,a);
}
if(metaH)officialBlock(m,w,p,metaY);
if(show)dutyPanel(w,p,a,base+metaH-8);
$('canvasWrap').classList.toggle('duty',show);
$('canvasWrap').classList.toggle('portrait',p);$('size').textContent=w+' × '+h+' px';
}
document.querySelectorAll('.role').forEach(b=>b.addEventListener('click',()=>setRole(b.dataset.role)));
$('shiftPreset').addEventListener('click',()=>{ $('morningStart').value='05:00'; $('morningEnd').value='10:00'; $('nightStart').value='20:00'; $('nightEnd').value='01:00'; draw();notify('Split shift সেট হয়েছে'); });
function setLayout(l){layout=l;document.querySelectorAll('.layout').forEach(b=>{const a=b.dataset.layout===l;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a))});draw()}
function setColor(c){color=c;document.documentElement.style.setProperty('--accent',c==='green'?'#09e4a0':'#ff4054');document.querySelectorAll('.color').forEach(b=>{const a=b.dataset.color===c;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a))});draw()}
function notify(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700)}
function clearPhoto(){photoVersion++;portrait=null;photoInput.value='';$('thumb').innerHTML='<span>＋</span>';$('removePhoto').hidden=true;$('photoError').textContent='';draw()}
photoInput.addEventListener('change',()=>{const file=photoInput.files[0];if(!file)return;const v=++photoVersion;$('photoError').textContent='';if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024){$('photoError').textContent='JPG, PNG বা WEBP ছবি দিন (10 MB-এর কম)।';photoInput.value='';return}const reader=new FileReader();reader.onload=()=>{const im=new Image();im.onload=()=>{if(v!==photoVersion)return;portrait=im;const thumb=document.createElement('img');thumb.src=reader.result;thumb.alt='প্রোফাইল ছবি';$('thumb').replaceChildren(thumb);$('removePhoto').hidden=false;draw()};im.onerror=()=>{if(v===photoVersion)$('photoError').textContent='ছবিটি পড়া যায়নি। অন্য ছবি দিন।'};im.src=reader.result};reader.onerror=()=>{$('photoError').textContent='ছবিটি পড়া যায়নি।'};reader.readAsDataURL(file)});
$('form').addEventListener('submit',e=>e.preventDefault());$('form').addEventListener('input',e=>{if(e.target!==photoInput)draw()});$('removePhoto').addEventListener('click',clearPhoto);document.querySelectorAll('.layout').forEach(b=>b.addEventListener('click',()=>setLayout(b.dataset.layout)));document.querySelectorAll('.color').forEach(b=>b.addEventListener('click',()=>setColor(b.dataset.color)));
$('reset').addEventListener('click',()=>{$('form').reset();setRole('custom',false);clearPhoto();clearSignature();setLayout('landscape');setColor('green');notify('কার্ড রিসেট হয়েছে')});
$('download').addEventListener('click',()=>{draw();card.toBlob(blob=>{if(!blob){notify('ডাউনলোড করা যায়নি');return}const url=URL.createObjectURL(blob),a=document.createElement('a');const name=($('name').value.trim()||'team-member').replace(/[^\p{L}\p{N}_-]+/gu,'-');a.href=url;a.download='KUBER88-'+name+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);notify('PNG কার্ড তৈরি হয়েছে')},'image/png')});$('print').addEventListener('click',()=>{draw();window.print()});draw();
