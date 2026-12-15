
(function(){"use strict";
var v=document.querySelector('.video-facade');
if(v){v.addEventListener('click',function(){
 var f=document.createElement('iframe');
 f.src='https://www.youtube-nocookie.com/embed/xIbawklc4Lg?autoplay=1&rel=0';
 f.title='Rutivo';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
 v.replaceChildren(f);},{once:true});}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
}else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});}
})();
