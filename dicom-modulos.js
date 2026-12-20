/* RADIOCORE: solo se muestran casos configurados, dentro de su módulo.
   Añadir aquí exclusivamente archivos públicos autorizados, con revisión de
   metadatos y píxeles. Nunca añadir estudios sin desidentificar. */
(()=>{
'use strict';
const cases=Object.freeze({
 'fractura-nasal': [{id:'demo',synthetic:true,title:'Demostración sintética · 18 cortes',license:'Simulación del formato DICOM. No muestra una fractura ni corresponde a un paciente.'}]
 // Añadir casos públicos autorizados con: {id, title, license, files:['001.dcm']}.
});
const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9-]{0,62}$/.test(s);
const validFile=s=>typeof s==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,90}\.dcm$/i.test(s);
function insert(){
 const root=document.getElementById('module');if(!root||root.hidden)return;
 const moduleId=location.hash.slice(1).split('/')[0];
 const available=cases[moduleId];
 if(!validId(moduleId)||!Array.isArray(available)||!available.length||root.querySelector('[data-dicom-cases]'))return;
 const section=document.createElement('section');section.dataset.dicomCases='';section.className='rx-card card';
 const h=document.createElement('h3');h.textContent='Casos DICOM de este módulo';section.append(h);
 const lbl=document.createElement('p');lbl.textContent='Cargar un caso descarga una copia pública en el navegador. Los archivos que abras desde el dispositivo no se suben.';section.append(lbl);
 const end=root.querySelector('.rx-content')||root;
 if(end===root){const intro=root.querySelector('.module-intro');if(intro)intro.after(section);else root.prepend(section);}
 else end.prepend(section);
 for(const x of available){
  if(!validId(x.id)||(!x.synthetic&&(!x.files?.length||x.files.length>1500||!x.files.every(validFile))))continue;
  const entry=document.createElement('div'), t=document.createElement('h4'), b=document.createElement('button'), l=document.createElement('p'), host=document.createElement('div');
  t.textContent=x.title;b.type='button';b.textContent=x.synthetic?'Abrir demostración DICOM':'Abrir caso DICOM';l.textContent=x.license||'';l.setAttribute('role','status');
  entry.append(t,l,b,host);section.append(entry);
  let stop=null;
  b.onclick=async()=>{
   if(stop){stop.abort();stop=null;host.replaceChildren();b.textContent=x.synthetic?'Abrir demostración DICOM':'Abrir caso DICOM';l.textContent=x.license||'';return;}
   const req=new AbortController();stop=req;b.textContent='Cerrar caso';l.textContent='Cargando serie docente…';
   const iframe=document.createElement('iframe');iframe.title='Visor del caso DICOM';iframe.setAttribute('sandbox','allow-scripts');iframe.src='./visor-dicom.html';
   Object.assign(iframe.style,{display:'block',width:'100%',height:'900px',border:'0'});
   const ready=new Promise((res,rej)=>{
    const timer=setTimeout(()=>{cleanup();rej(new Error('El visor no respondió.'));},15000);
    function cleanup(){clearTimeout(timer);window.removeEventListener('message',on);req.signal.removeEventListener('abort',cancel);}
    function cancel(){cleanup();rej(new Error('Cancelado'));}
    function on(e){if(e.source!==iframe.contentWindow||e.origin!=='null'||e.data?.type!=='rc-dicom-ready')return;cleanup();res();}
    window.addEventListener('message',on);req.signal.addEventListener('abort',cancel,{once:true});
   });
   host.replaceChildren(iframe);
   try{
    await ready;
    if(x.synthetic){iframe.contentWindow.postMessage({type:'rc-dicom-demo'},'*');l.textContent=x.license;return;}
    const blobs=[];let total=0;
    for(const f of x.files){
     if(!host.isConnected||req.signal.aborted)throw new Error('Cancelado');
     const path='./dicom-cases/'+moduleId+'/'+x.id+'/'+f;
     const r=await fetch(path,{credentials:'omit',redirect:'error',signal:req.signal});
     if(!r.ok||!r.body)throw new Error('No se pudo leer uno de los archivos del caso.');
     const reader=r.body.getReader(), chunks=[];
     while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;
      if(total>192*1024*1024){await reader.cancel();throw new Error('La serie supera el límite docente de 192 MiB.');}
      chunks.push(value);
     }
     blobs.push(new Blob(chunks));
    }
    if(req.signal.aborted||!host.isConnected)return;
    iframe.contentWindow.postMessage({type:'rc-dicom-case',files:blobs},'*');l.textContent=x.license||'Caso docente';
   }catch(e){
    if(req.signal.aborted||!host.isConnected)return;
    l.textContent=e.message;host.replaceChildren();b.textContent=x.synthetic?'Abrir demostración DICOM':'Abrir caso DICOM';stop=null;
   }
  };
  if(x.synthetic&&new URLSearchParams(location.search).get('dicom')===x.id){b.click();requestAnimationFrame(()=>section.scrollIntoView({block:'start'}));}
 }
}
function init(){
 const root=document.getElementById('module');if(!root)return;
 let pending=false;
 const schedule=()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;insert();});};
 new MutationObserver(schedule).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',schedule);schedule();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
