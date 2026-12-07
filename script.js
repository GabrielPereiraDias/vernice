// ====== CONFIGURE AQUI ======
const WHATSAPP = "5512900000000"; // DDI+DDD+número, só dígitos
// ============================
document.documentElement.classList.add('js');

document.querySelectorAll('.ph img').forEach(img=>{
  const miss=()=>img.parentElement.classList.add('missing');
  img.addEventListener('error',miss);
  if(img.complete && img.naturalWidth===0) miss();
});

// menu
const nav=document.getElementById('nav'),menu=document.getElementById('menu'),burger=document.getElementById('burger');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60),{passive:true});
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

// item ativo do menu conforme a rolagem
const links=[...menu.querySelectorAll('a')];
const secs=['topo','sobre','trabalhos','artistas','agendar'].map(id=>document.getElementById(id));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.dataset.s===e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>s&&spy.observe(s));

// lightbox (todas as fotos da galeria, na ordem)
const figs=[...document.querySelectorAll('.g')];
const lb=document.getElementById('lb'),lbImg=document.getElementById('lb-img');
let cur=0;
const show=i=>{cur=(i+figs.length)%figs.length;const im=figs[cur].querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt};
const openAt=i=>{if(figs[i].classList.contains('missing'))return;show(i);lb.hidden=false;document.body.style.overflow='hidden'};
figs.forEach((f,i)=>f.addEventListener('click',()=>openAt(i)));
document.querySelectorAll('.open').forEach(b=>b.addEventListener('click',()=>openAt(+b.dataset.i)));
const close=()=>{lb.hidden=true;document.body.style.overflow=''};
document.getElementById('lb-x').onclick=close;
document.getElementById('lb-p').onclick=()=>show(cur-1);
document.getElementById('lb-n').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});

// formulário -> WhatsApp
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(e.target);
  const msg=`Olá, Vernice! Meu nome é ${d.get('nome')}. Quero fazer uma tatuagem${d.get('local')?' em '+d.get('local'):''}. ${d.get('ideia')||''}`.trim();
  open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,'_blank');
});
document.getElementById('wa-link').href=`https://wa.me/${WHATSAPP}`;
document.getElementById('ano').textContent=new Date().getFullYear();

// revelações: cortina nas fotos, linhas no título
document.querySelectorAll('.reveal-lines .line').forEach((l,i)=>l.firstElementChild.style.setProperty('--i',i));
figs.forEach((g)=>{const i=[...g.parentElement.children].indexOf(g);g.style.setProperty('--d',i*0.15+'s')});
const alvos=document.querySelectorAll('.g,.reveal-lines');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  alvos.forEach(a=>io.observe(a));
}else alvos.forEach(a=>a.classList.add('in'));
