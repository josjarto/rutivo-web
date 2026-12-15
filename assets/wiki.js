/* Buscador simple de la wiki: filtra tarjetas por texto y palabras clave. */
(function(){var i=document.getElementById('wiki-buscar');if(!i)return;
var cards=[].slice.call(document.querySelectorAll('.card'));var none=document.getElementById('sin-resultados');
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
i.addEventListener('input',function(){var q=norm(i.value.trim());var n=0;
cards.forEach(function(c){var ok=!q||norm(c.textContent+' '+(c.getAttribute('data-k')||'')).indexOf(q)>-1;c.style.display=ok?'':'none';if(ok)n++;});
if(none)none.style.display=n?'none':'block';});})();
