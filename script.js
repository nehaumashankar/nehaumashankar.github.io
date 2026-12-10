const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰'}));
const lightbox=document.querySelector('.lightbox');
const lightboxImage=lightbox?.querySelector('img');
const lightboxCaption=lightbox?.querySelector('p');
function closeLightbox(){lightbox?.classList.remove('open');document.body.style.overflow=''}
document.querySelectorAll('[data-image]').forEach(card=>card.addEventListener('click',()=>{if(!lightbox||!lightboxImage)return;lightboxImage.src=card.dataset.image;lightboxImage.alt=card.dataset.title||'Portfolio image';lightboxCaption.textContent=card.dataset.title||'';lightbox.classList.add('open');document.body.style.overflow='hidden'}));
lightbox?.querySelector('.lightbox-close')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
