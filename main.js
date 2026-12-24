(function(){
var toggle=document.querySelector('[data-menu-toggle]');
var menu=document.querySelector('[data-mobile-menu]');
if(toggle&&menu){
  toggle.addEventListener('click',function(){
    var open=menu.hasAttribute('hidden');
    if(open){menu.removeAttribute('hidden');}else{menu.setAttribute('hidden','');}
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    toggle.innerHTML=open?'<i class="bi bi-x-lg"></i>':'<i class="bi bi-list"></i>';
  });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){
      menu.setAttribute('hidden','');
      toggle.setAttribute('aria-expanded','false');
      toggle.innerHTML='<i class="bi bi-list"></i>';
    });
  });
}
var links=document.querySelectorAll('.main-nav a[href^="#"]');
var map={};
links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
var obs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting&&map[e.target.id]){
      links.forEach(function(a){a.classList.remove('active');});
      map[e.target.id].classList.add('active');
    }
  });
},{rootMargin:'-40% 0px -55% 0px'});
Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)obs.observe(el);});

var lb=document.getElementById('lightbox');
var lbImg=document.getElementById('lb-img');
document.querySelectorAll('[data-lightbox] img').forEach(function(img){
  img.parentElement.addEventListener('click',function(){
    lbImg.src=img.currentSrc||img.src;
    lbImg.alt=img.alt;
    lb.removeAttribute('hidden');
    document.body.style.overflow='hidden';
  });
});
function closeLb(){lb.setAttribute('hidden','');lbImg.src='';document.body.style.overflow='';}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.closest('.lb-close'))closeLb();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hasAttribute('hidden'))closeLb();});
})();
