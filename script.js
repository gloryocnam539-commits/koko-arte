const intro = document.getElementById('intro');
const video = document.getElementById('introVideo');
const skip = document.getElementById('skipIntro');
let introClosed = false;
function closeIntro(){
  if(introClosed) return;
  introClosed = true;
  intro.classList.add('hidden');
  document.body.classList.remove('intro-active');
  video.pause();
  setTimeout(()=>{intro.remove();},850);
}
skip.addEventListener('click',closeIntro);
video.addEventListener('ended',closeIntro);
video.addEventListener('error',closeIntro);
// Evita bloquear la página si el video no carga o tarda demasiado.
const maxWait = setTimeout(closeIntro,20000);
video.addEventListener('ended',()=>clearTimeout(maxWait));
video.play().catch(()=>closeIntro());

const visor=document.getElementById('visor');
const imagenGrande=document.getElementById('imagenGrande');
const cerrar=document.getElementById('cerrar');
let lastFocus=null;
document.querySelectorAll('[data-full]').forEach(card=>{
  card.addEventListener('click',()=>{
    lastFocus=document.activeElement;
    imagenGrande.src=card.dataset.full;
    imagenGrande.alt=card.dataset.alt || card.querySelector('img')?.alt || 'Ilustración ampliada';
    visor.classList.add('open');
    visor.setAttribute('aria-hidden','false');
    cerrar.focus();
  });
});
function closeViewer(){visor.classList.remove('open');visor.setAttribute('aria-hidden','true');imagenGrande.removeAttribute('src');lastFocus?.focus();}
cerrar.addEventListener('click',closeViewer);
visor.addEventListener('click',e=>{if(e.target===visor)closeViewer();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&visor.classList.contains('open'))closeViewer();});

// Los seis dibujos antiguos se mostrarán automáticamente cuando estén en img/.
document.querySelectorAll('.card.original img').forEach(img=>{
  img.addEventListener('error',()=>img.closest('.card').remove());
});

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
  },{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));}
