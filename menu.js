(function(){var m=document.getElementById('mmenu'),b=document.querySelector('.mbtn');if(!m||!b)return;var c=m.querySelector('.mclose');
function t(o){m.hidden=!o;b.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';(o?c:b).focus({preventScroll:true})}
b.addEventListener('click',function(){t(true)});m.addEventListener('click',function(e){if(e.target.closest('a,.mclose'))t(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)t(false)});matchMedia('(min-width:861px)').addEventListener('change',function(e){if(e.matches&&!m.hidden)t(false)})})();
