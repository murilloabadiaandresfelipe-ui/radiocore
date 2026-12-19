/* RADIOCORE · Ecografía abdominal urgente en pediatría. */
(()=>{
'use strict';
const a=(href,text)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const note=(title,body)=>`<p class="rx-note"><strong>${title}</strong> ${body}</p>`;
const image=(f,alt,tip,author,url,license,licenseUrl)=>`<figure><img src="./${f}" loading="lazy" decoding="async" alt="${alt}"><figcaption><strong>Qué mirar:</strong> ${tip}<br><small>${a(url,author)} · ${a(licenseUrl,license)} · original sin cambios</small></figcaption></figure>`;
const step=(name,text)=>`<li><strong>${name}.</strong> ${text}</li>`;
const refs={
 acrVom:'https://acsearch.acr.org/docs/69445/Narrative/',
 pylMeta:'https://doi.org/10.1259/bjr.20211251',
 acrApp:'https://acsearch.acr.org/docs/3105874/Narrative/',
 reddan:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6323308/',
 idsa:'https://www.idsociety.org/practice-guideline/intra-abdominal-infections/',
 acrPain:'https://acsearch.acr.org/docs/3196027/Narrative/'
};
const atlases={
 p:`<path d="M56 126C68 69 151 62 197 99Q213 120 248 122L300 123Q319 92 349 114Q373 136 355 167Q339 183 309 168L247 169Q212 169 195 187C140 214 63 189 56 126Z" fill="#db9a82" stroke="#794346" stroke-width="2"/><path d="M74 130Q105 80 165 103Q199 111 221 135H309Q334 117 350 138Q355 146 341 155Q323 157 307 147L223 147Q190 149 175 169Q104 192 74 130Z" fill="#fee3b4" stroke="#955a41" stroke-width="2"/><path d="M229 118v18m-6-18h12m-12 18h12M232 180h73m-73-6v12m73-12v12" fill="none" stroke="#146866" stroke-width="3"/><g fill="#442d31"><text x="74" y="58">Antro</text><text x="206" y="71">Grosor de una pared</text><text x="294" y="207">Bulbo duodenal</text><text x="199" y="205">Canal</text></g><path d="M105 64l20 36m126-24-20 40m106 75 4-28" stroke="#442d31" fill="none"/>`,
 a:`<path d="M72 67h112q21 0 23 25v54q-7 32-52 35H81q-30-6-31-30V96q2-29 22-29Z" fill="#da9c82" stroke="#814c49" stroke-width="2"/><path d="M154 180q36-29 68-4t80-1q18-12 51 9" stroke="#844b48" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M154 180q36-29 68-4t80-1q18-12 51 9" stroke="#e8b39a" stroke-width="23" fill="none" stroke-linecap="round"/><path d="M157 180q35-25 64-4t80-1q18-12 49 8" stroke="#fff0c8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M250 172v26m-6-26h12m-12 26h12" stroke="#146866" stroke-width="3"/><g fill="#442d31"><text x="88" y="126">Ciego</text><text x="218" y="119">Serosa a serosa</text><text x="113" y="220">Base</text><text x="315" y="220">Punta ciega</text></g><path d="m268 124-16 45m-117 32 19-16m188 20 10-17" stroke="#442d31" fill="none"/>`,
 i:`<circle cx="120" cy="135" r="67" fill="#d3917c" stroke="#804449" stroke-width="2"/><circle cx="120" cy="135" r="54" fill="#f3cc94"/><circle cx="117" cy="135" r="43" fill="#aa5d56"/><ellipse cx="113" cy="136" rx="32" ry="31" fill="#ffe5ab"/><ellipse cx="106" cy="136" rx="19" ry="18" fill="#c07e6f"/><path d="M222 89q65-21 145 6v81q-56 24-145 1Z" fill="#d3917c" stroke="#804449" stroke-width="2"/><path d="M220 108q63-15 115 13q17 13 0 28q-39 24-115 8" fill="#f3cc94" stroke="#804449" stroke-width="7"/><path d="M220 127q73-6 101 10q-30 12-101 4" fill="none" stroke="#ac6558" stroke-width="8"/><g fill="#442d31"><text x="64" y="51">Diana · axial</text><text x="219" y="51">Pseudorriñón · longitudinal</text><text x="75" y="227">Capas intestinales</text><text x="232" y="227">Mesenterio arrastrado</text></g><path d="M121 210l31-31m146 29 4-56" stroke="#442d31" fill="none"/>`
};
const diagram=(key,name)=>`<figure><svg role="img" aria-label="${name}" viewBox="0 0 410 245" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ped-bg-${key}" x2="1" y2="1"><stop stop-color="#fff5e3"/><stop offset="1" stop-color="#eed9bd"/></linearGradient></defs><rect x="1" y="1" width="408" height="243" rx="20" fill="url(#ped-bg-${key})" stroke="#cfb49c"/><g font-family="system-ui,sans-serif" font-size="12" font-weight="650">${atlases[key]}</g></svg><figcaption>Esquema didáctico original. No es una ecografía ni está a escala.</figcaption></figure>`;
const topics=[
 {key:'p',title:'Estenosis hipertrófica de píloro',short:'Píloro',context:'Lactante pequeño con vómitos no biliosos progresivos, típicamente en proyectil. El vómito bilioso no sigue este circuito: requiere valoración urgente por posible obstrucción/malrotación-vólvulo.',
 technique:[
 ['Localiza primero el antro','Con el lactante en decúbito supino, usa un transductor lineal de alta frecuencia. Desde el epigastrio, sigue la curva del antro hacia el bulbo duodenal; el hígado proporciona una ventana. Si el gas oculta el canal, prueba decúbito lateral derecho.'],
 ['Mide en un eje verdadero','Obtén cortes corto y largo. Mide el grosor de una sola capa muscular hipoecoica, entre sus bordes, sin sumar mucosa, luz ni pared opuesta. En el eje largo mide la longitud del canal entre antro y bulbo, sin incluir el antro contraído. Guarda calipers y cine.'],
 ['Espera a que abra','Observa varias ondas antrales. Registra relajación y paso hacia el bulbo o ausencia persistente de apertura. Si la ventana sigue siendo pobre, documenta la limitación; no fuerces tomas ni retrases una valoración urgente.']],
 read:'El <strong>grosor muscular ≥3 mm</strong> es un criterio de apoyo bien estudiado (sensibilidad 97,6%, especificidad 98,8% agrupadas en el metaanálisis de 2022). Un canal persistentemente alargado (referencias frecuentes ≈15–16 mm, variables según protocolo), músculo engrosado y ausencia de apertura franca apoyan la estenosis. No confundas el diámetro transversal total con el grosor muscular.',
 pit:'El piloroespasmo puede imitar el engrosamiento inicial, pero relaja y permite paso durante la observación. En prematuros, lactantes pequeños o enfermedad incipiente, un grosor limítrofe no basta para excluirla. Si persiste la clínica tras un estudio equívoco, valorar reevaluación experta/repetición según el circuito local.',
 checks:['Antro, canal y bulbo identificados','Grosor de una sola pared muscular','Longitud en eje largo correcto','Apertura/paso documentados en cine'],
 report:'Grosor muscular de una pared: ___ mm. Longitud del canal pilórico: ___ mm. Durante la observación: [apertura y paso al bulbo / ausencia persistente de apertura / evaluación limitada]. Conclusión: [compatible / no sugestivo en un estudio adecuado / indeterminado]. Si hay discordancia, indicar cuál.',
 q:'El píloro mide 2,5 mm de grosor en un plano dudoso y no se documenta apertura. ¿Qué haces?',
 opts:['Excluir estenosis por el valor aislado','Optimizar el eje, observar el paso y reevaluar si persiste la sospecha','Diagnosticar estenosis solo por falta de paso en ese instante','Usar el diámetro total en lugar del grosor muscular'],
 answer:1,why:'Una sola medición limítrofe y una observación incompleta no resuelven el diagnóstico. Repite en eje verdadero y documenta la dinámica.'},
 {key:'a',title:'Apendicitis aguda',short:'Apéndice',context:'Ante sospecha clínica intermedia, la ecografía focalizada en la fosa ilíaca derecha es primera línea. El resultado depende de la visualización y del riesgo pretest.',
 technique:[
 ['Comienza donde más duele','Usa transductor lineal de alta frecuencia y compresión gradual para desplazar gas. Identifica ciego, psoas y vasos ilíacos; localiza la base apendicular y sigue el tubo de fondo ciego hasta la punta en dos planos.'],
 ['Mide y comprueba la compresión','Mide el diámetro máximo externo, de serosa a serosa, perpendicular al eje. Documenta compresibilidad y Doppler mural, con escala baja y evitando comprimir en exceso al activar color.'],
 ['Busca una localización atípica','Si no aparece, repite el barrido retrocecal y pélvico. Prueba decúbito lateral izquierdo, ventana por el flanco derecho y sonda de menor frecuencia si hay profundidad. Explora la pelvis y posibles diagnósticos alternativos según la clínica.']],
 read:'Combina apéndice no compresible, aumento de calibre, hiperemia mural y reacción de la grasa. <strong>Más de 6 mm aislados no diagnostican apendicitis;</strong> en clasificaciones de investigación, 6–8 mm es una zona gris. Busca apendicolito con sombra, líquido complejo, flemón o absceso.',
 pit:'No visualizado no equivale a normal. Si no ves la punta, una apendicitis distal puede pasar inadvertida. Tras perforación el apéndice puede descomprimirse y la necrosis puede reducir la señal Doppler. Si la ecografía es indeterminada y persiste la sospecha, considerar reevaluación y RM o TC según el contexto y el protocolo local.',
 checks:['Base y punta seguidas en dos planos','Calibre externo y compresibilidad documentados','Doppler mural y grasa periapendicular valorados','Líquido/colección o limitación consignados'],
 report:'Apéndice [visualizado de base a punta / parcialmente visualizado / no identificado]. Si visible: diámetro máximo externo ___ mm; compresibilidad ___; vascularización mural ___. Signos secundarios evaluados: ___. Conclusión: [compatible / no sugestivo con visualización completa / estudio indeterminado], con complicaciones o limitaciones si procede.',
 q:'Mides 6,5 mm en un apéndice compresible, con grasa adyacente sin cambios. ¿Qué interpretación es correcta?',
 opts:['Apendicitis confirmada','Apendicolito demostrado','El calibre por sí solo no confirma apendicitis','Perforación por ausencia de reacción de la grasa'],
 answer:2,why:'Un diámetro levemente aumentado se solapa con apéndices no inflamados; integra evaluación completa, compresibilidad, signos secundarios y clínica.'},
 {key:'i',title:'Invaginación intestinal',short:'Invaginación',context:'Dolor episódico, vómitos o letargo en lactante o niño pequeño. La tríada clásica puede estar ausente. Usa la ecografía como primera prueba ante sospecha.',
 technique:[
 ['Barre el marco cólico','Con transductor lineal, empieza en la fosa ilíaca derecha y sigue colon ascendente, flexura hepática, transverso y descendente. Completa con barrido central y pélvico si no encuentras la lesión o sospechas invaginación enteroentérica.'],
 ['Confirma en dos planos','En axial busca anillos concéntricos (diana); en longitudinal, capas superpuestas (pseudorriñón). Localiza el segmento, mide diámetro externo y longitud, y busca grasa o ganglios mesentéricos arrastrados, obstrucción y posible punto guía.'],
 ['Valora compromiso y evolución','Registra flujo mural con ajustes para flujo lento, líquido atrapado entre capas, líquido libre y dilatación proximal. Si parece delgado-delgado transitoria, documenta su desaparición si se observa y reevalúa ante síntomas persistentes.']],
 read:'La <strong>ileocólica</strong> suele seguir el marco cólico e incorpora mesenterio; requiere comunicación urgente y valoración para reducción según el circuito pediátrico. La <strong>enteroentérica transitoria</strong> suele ser corta, pequeña, móvil, sin obstrucción ni punto guía y puede desaparecer en tiempo real.',
 pit:'El tamaño y la localización orientan, pero no deciden solos. Preocupan persistencia, punto guía, obstrucción, líquido atrapado y flujo reducido o ausente tras optimizar el Doppler. El flujo conservado no excluye compromiso. Si hay inestabilidad, peritonitis o sospecha de perforación, no debe retrasarse la valoración quirúrgica.',
 checks:['Marco cólico y resto abdominal barridos','Diana y eje largo documentados','Tipo, localización, diámetro y longitud anotados','Doppler, líquido, obstrucción y punto guía evaluados'],
 report:'En ___ se identifica [tipo si demostrable] con diámetro externo ___ mm y longitud ___ mm. Doppler mural ___; líquido atrapado ___; dilatación proximal ___; punto guía ___; evolución durante la exploración ___. Conclusión: ___; documentar aviso urgente si procede.',
 q:'Ves una diana en la flexura hepática con capas intestinales y grasa mesentérica en su interior. ¿Qué haces?',
 opts:['Asumir invaginación enteroentérica transitoria por la forma de diana','Esperar a que aparezca la tríada clínica','Excluir complicaciones porque hay algo de señal Doppler','Confirmar extensión en dos planos y comunicar de forma urgente la probable invaginación ileocólica'],
 answer:3,why:'Localización y mesenterio arrastrado orientan a ileocólica. El Doppler ayuda a evaluar el compromiso, pero no sustituye la comunicación urgente.'}
];
const ccby='https://creativecommons.org/licenses/by/2.0/';
const assets={
 p:[1,2,6].map((n,i)=>image('ped-piloro-'+n+'.png',['Píloro normal entre antro y duodeno, detrás de la vesícula','Paso de líquido desde el antro a través del píloro normal','Canal pilórico alargado con cálipers longitudinales'][i],['Ubica el píloro (flecha) entre antro (A) y duodeno (D), posterior a la vesícula (asterisco).','Busca la columna líquida en el canal (flecha). Es un fotograma de apertura, no un cine.','Sigue el canal de extremo a extremo donde están los cálipers 1. Esta medida no es el grosor muscular.'][i],'Costa Dias et al., Insights Imaging 2012, fig. '+n,'https://link.springer.com/article/10.1007/s13244-012-0168-x/figures/'+n,'CC BY 2.0',ccby)),
 a:[3,4,5].map((n,i)=>image('ped-apendice-'+n+'.png',['Apéndice normal en eje longitudinal','Apéndice inflamado y grasa reactiva en eje longitudinal','Apéndice inflamado del mismo paciente en corte transversal'][i],['Tubo de fondo ciego fino: el ciego queda por encima y los vasos ilíacos por debajo.','Sigue la pared edematosa y la grasa hiperecogénica adyacente.','Identifica la pared engrosada y mide perpendicularmente al eje, de serosa a serosa.'][i],'Quigley y Stafrace, Insights Imaging 2013, fig. '+n,'https://link.springer.com/article/10.1007/s13244-013-0275-3/figures/'+n,'CC BY 2.0',ccby)),
 i:[
 image('ped-invaginacion-diana.jpg','Diana de capas concéntricas de invaginación intestinal sobre riñón derecho','Los anillos intestinales están por delante del riñón derecho, que sirve como referencia anatómica.','Frank Gaillard / Radiopaedia, vía Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Intussusception_on_ultrasound.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),
 image('ped-invaginacion-transitoria.jpg','Dos planos de invaginación transitoria de intestino delgado','Compara ambos ejes: el segmento es corto y contiene un núcleo ecogénico. La desaparición durante la evaluación, si se documenta, apoya que sea transitoria.','Kim, Korean J Radiol 2004, fig. 1','https://doi.org/10.3348/kjr.2004.5.3.178','CC BY-NC 3.0','https://creativecommons.org/licenses/by-nc/3.0/')
 ]
};
const topic=(t,i)=>`<section class="ped-topic"><p class="eyebrow">0${i+1} / Exploración dirigida</p><h3 id="ped-${t.key}">${t.title}</h3>
<p class="rx-lead">${t.context}</p><div class="rx-grid"><div class="rx-card"><h4>Cómo hacer el barrido</h4><ol>${t.technique.map(([label,txt])=>step(label,txt)).join('')}</ol></div><div class="rx-card">${diagram(t.key,'Anatomía orientativa: '+t.title)}</div></div>
<div class="rx-grid"><div class="rx-card"><h4>Cómo interpretarlo</h4><p>${t.read}</p></div><div class="rx-card"><h4>Error que cambia el informe</h4><p>${t.pit}</p></div></div>
<h4 style="margin-top:1.2rem">Atlas · ecografías clínicas ampliables</h4><div class="rx-grid ped-figs">${assets[t.key].join('')}</div>
<div class="rx-grid"><fieldset class="ped-checks" data-check="${t.key}"><legend>Checklist de exploración · ${t.short}</legend>
${t.checks.map((label,j)=>`<label style="display:block;margin:.45rem 0"><input type="checkbox" data-index="${j}"> ${label}</label>`).join('')}
<div class="rx-controls"><progress max="${t.checks.length}" value="0" aria-label="Progreso de ${t.short}"></progress><output aria-live="polite"></output><button type="button" class="ped-reset">Reiniciar</button></div></fieldset>
<fieldset><legend>Qué dejar en el informe</legend><p>${t.report}</p></fieldset></div>
</section>`;
const html=`
<p class="rx-lead"><strong>Tres preguntas de guardia.</strong> ¿El píloro abre y permite el paso? ¿Puedes seguir el apéndice de base a punta? ¿La invaginación involucra el colon o es de intestino delgado?</p>
${note('Alcance docente.','Usa las medidas junto con la técnica, la dinámica y la clínica. No conviertas una exploración incompleta en un estudio normal.')}
${topics.map(topic).join('')}
<section><h3>Casos interactivos</h3><div class="rx-grid">
${topics.map(t=>`<fieldset class="ped-quiz" data-quiz="${t.key}"><legend>${t.short}</legend><p><strong>${t.q}</strong></p><div style="display:grid;gap:7px">${t.opts.map((opt,j)=>`<button type="button" data-choice="${j}" aria-pressed="false" style="text-align:left;white-space:normal">${opt}</button>`).join('')}</div><p class="ped-feedback" aria-live="polite"></p></fieldset>`).join('')}
</div></section>
<section><h3>Bibliografía</h3><ul>
<li>${a(refs.acrVom,'ACR · Vómitos en lactantes')}; ${a(refs.pylMeta,'van den Bunder et al., BJR 2022 · Metaanálisis del píloro')}; ${a('https://pubmed.ncbi.nlm.nih.gov/38418631/','Yousef et al., Pediatr Radiol 2024 · Dónde medir el músculo')}</li>
<li>${a(refs.acrApp,'ACR · Sospecha de apendicitis en niños')}; ${a(refs.reddan,'Reddan et al., Ultrasonography 2019 · Signos secundarios en estudio prospectivo')}; ${a(refs.idsa,'IDSA 2024 · Imagen tras ecografía indeterminada')}</li>
<li>${a(refs.acrPain,'ACR · Dolor abdominal en niños')}; ${a('https://pmc.ncbi.nlm.nih.gov/articles/PMC9815940/','Hwang et al., Clin Exp Pediatr 2023 · Invaginación y reducción')}; ${a('https://doi.org/10.3348/kjr.2004.5.3.178','Kim, Korean J Radiol 2004 · Invaginación transitoria')}</li>
</ul></section>`;
function mount(root){
 for(const t of topics){
  const box=root.querySelector(`[data-check="${t.key}"]`);
  const inputs=[...box.querySelectorAll('input')], key='rc-ped-check-v1-'+t.key;
  let saved=[];
  try{const x=JSON.parse(localStorage.getItem(key));if(Array.isArray(x))saved=x;}catch{}
  inputs.forEach((b,j)=>b.checked=saved[j]===true);
  function paint(save){
   const marks=inputs.map(b=>b.checked), n=marks.filter(Boolean).length;
   box.querySelector('progress').value=n;
   box.querySelector('output').textContent=n+' de '+inputs.length;
   if(save)try{localStorage.setItem(key,JSON.stringify(marks));}catch{}
  }
  box.addEventListener('change',()=>paint(true));
  box.querySelector('.ped-reset').onclick=()=>{inputs.forEach(x=>x.checked=false);paint(true);};
  paint(false);
  const quiz=root.querySelector(`[data-quiz="${t.key}"]`);
  const opts=[...quiz.querySelectorAll('[data-choice]')];
  for(const opt of opts)opt.onclick=()=>{
    opts.forEach(o=>o.setAttribute('aria-pressed',String(o===opt)));
    const correct=Number(opt.dataset.choice)===t.answer;
    quiz.querySelector('.ped-feedback').textContent=(correct?'Correcto. ':'No es la mejor opción. ')+t.why;
  };
 }
}
window.RCExtra.push({id:'ecografia-pediatrica-urgente',title:'Ecografía abdominal urgente en pediatría',sub:'Píloro, apéndice e invaginación: de colocar la sonda al informe.',tags:['Guardia','Abdomen','Pediatría','Píloro','Estenosis hipertrófica','Apendicitis','Invaginación intestinal'],mins:18,activity:'8 ecografías · Checklists · Casos',html,mount});
})();
