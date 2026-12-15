(() => {
 const canvas=document.getElementById('canvas'),ctx=canvas.getContext('2d'),$=id=>document.getElementById(id);
 const translations={
  en:{home:'Home',image:'Image',view:'View',untitled:'Untitled canvas',brush:'Brush',eraser:'Eraser',line:'Line',rectangle:'Rectangle',ellipse:'Ellipse',text:'Text',tools:'Tools',size:'Size',color:'Color',brushSettings:'Brush settings',colors:'Colors',undo:'Undo',clear:'Clear',actions:'Actions',canvas:'Canvas',whiteCanvas:'White canvas',canvasHint:'Draw with your mouse, finger, or stylus.',layers:'Layers',background:'Background',layerHint:'One editable layer in this preview.',previewMode:'Interactive web preview',ready:'Ready',drawing:'Drawing',cleared:'Canvas cleared'},
  ar:{home:'الرئيسية',image:'الصورة',view:'عرض',untitled:'لوحة بدون عنوان',brush:'فرشاة',eraser:'ممحاة',line:'خط',rectangle:'مستطيل',ellipse:'دائرة',text:'نص',tools:'الأدوات',size:'الحجم',color:'اللون',brushSettings:'إعدادات الفرشاة',colors:'الألوان',undo:'تراجع',clear:'مسح',actions:'إجراءات',canvas:'لوحة الرسم',whiteCanvas:'خلفية بيضاء',canvasHint:'ارسم باستخدام الماوس أو اللمس أو القلم.',layers:'الطبقات',background:'الخلفية',layerHint:'طبقة واحدة قابلة للتحرير في هذه النسخة.',previewMode:'معاينة تفاعلية عبر المتصفح',ready:'جاهز',drawing:'جارٍ الرسم',cleared:'تم مسح اللوحة'}
 };
 let lang='en',tool='brush',color=$('color').value,size=5,drawing=false,start=null,snapshot=null,history=[];
 function white(){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)}
 white();
 function save(){try{history.push(ctx.getImageData(0,0,canvas.width,canvas.height));if(history.length>25)history.shift()}catch(e){}}
 save();
 function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
 function stroke(p){ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=size;ctx.strokeStyle=tool==='eraser'?'#ffffff':color;ctx.fillStyle=color}
 function drawShape(a,b){ctx.beginPath();if(tool==='line'){ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}else if(tool==='rect'){ctx.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y)}else if(tool==='ellipse'){ctx.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,Math.PI*2);ctx.stroke()}}
 canvas.addEventListener('pointerdown',e=>{drawing=true;canvas.setPointerCapture(e.pointerId);start=point(e);save();snapshot=ctx.getImageData(0,0,canvas.width,canvas.height);stroke(start);if(tool==='text'){const t=prompt(lang==='ar'?'اكتب النص':'Enter text');if(t){ctx.fillStyle=color;ctx.font=`${Math.max(18,size*6)}px Segoe UI, Arial`;ctx.fillText(t,start.x,start.y)}drawing=false;$('saveState').textContent=translations[lang].ready;return}if(tool==='brush'||tool==='eraser'){ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.lineTo(start.x+.1,start.y+.1);ctx.stroke()}$('saveState').textContent=translations[lang].drawing});
 canvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=point(e);if(tool==='brush'||tool==='eraser'){stroke(p);ctx.lineTo(p.x,p.y);ctx.stroke()}else{ctx.putImageData(snapshot,0,0);stroke(p);drawShape(start,p)}});
 function end(){if(!drawing)return;drawing=false;start=null;snapshot=null;$('saveState').textContent=translations[lang].ready}
 canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
 document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>{tool=b.dataset.tool;document.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('active',x===b));$('statusTool').textContent=translations[lang][({brush:'brush',eraser:'eraser',line:'line',rect:'rectangle',ellipse:'ellipse',text:'text'})[tool]]}));
 $('size').addEventListener('input',e=>{size=+e.target.value;$('sizeValue').textContent=size+' px'});
 $('color').addEventListener('input',e=>{color=e.target.value;$('swatch').style.background=color});
 document.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>{$('color').value=b.dataset.color;color=b.dataset.color;$('swatch').style.background=color}));
 $('undoBtn').addEventListener('click',()=>{if(history.length>1){history.pop();ctx.putImageData(history[history.length-1],0,0)}});
 $('clearBtn').addEventListener('click',()=>{save();white();history.push(ctx.getImageData(0,0,canvas.width,canvas.height));$('saveState').textContent=translations[lang].cleared});
 $('downloadBtn').addEventListener('click',()=>{const a=document.createElement('a');a.download='paint-studio.png';a.href=canvas.toDataURL('image/png');a.click()});
 $('langBtn').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';document.documentElement.lang=lang;document.body.dir=lang==='ar'?'rtl':'ltr';$('langBtn').textContent=lang==='ar'?'English':'عربي';document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;el.textContent=translations[lang][k]||el.textContent});$('statusTool').textContent=translations[lang][({brush:'brush',eraser:'eraser',line:'line',rect:'rectangle',ellipse:'ellipse',text:'text'})[tool]];$('saveState').textContent=translations[lang].ready});
 window.addEventListener('resize',()=>{});
})();