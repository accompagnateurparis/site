(function(){
  var fr=(document.documentElement.lang||'').indexOf('fr')===0;
  var L=fr?['Photo précédente','Photo suivante','Photo ']:['Previous photo','Next photo','Photo '];
  function setup(g){
    var imgs=g.querySelectorAll('img'); if(imgs.length<2||g.parentNode.classList.contains('m-gal-wrap')) return;
    var w=document.createElement('div'); w.className='m-gal-wrap'; g.parentNode.insertBefore(w,g); w.appendChild(g);
    function mk(cls,txt,lab){var b=document.createElement('button');b.type='button';b.className='gal-btn '+cls;b.innerHTML=txt;b.setAttribute('aria-label',lab);w.appendChild(b);return b;}
    var prev=mk('gal-prev','&#8249;',L[0]), next=mk('gal-next','&#8250;',L[1]);
    var dots=document.createElement('div'); dots.className='gal-dots'; w.appendChild(dots);
    var ds=[]; for(var i=0;i<imgs.length;i++){(function(i){var d=document.createElement('button');d.type='button';d.setAttribute('aria-label',L[2]+(i+1));d.onclick=function(){go(i)};dots.appendChild(d);ds.push(d);})(i);}
    function cur(){var r=g.getBoundingClientRect(),c=r.left+r.width/2,best=0,bd=1e9;for(var i=0;i<imgs.length;i++){var b=imgs[i].getBoundingClientRect(),d=Math.abs(b.left+b.width/2-c);if(d<bd){bd=d;best=i;}}return best;}
    function go(i){i=(i+imgs.length)%imgs.length;var r=g.getBoundingClientRect(),b=imgs[i].getBoundingClientRect();g.scrollBy({left:b.left-r.left,behavior:'smooth'});}
    function upd(){var c=cur();for(var i=0;i<ds.length;i++)ds[i].className=i===c?'on':'';}
    prev.onclick=function(){go(cur()-1)}; next.onclick=function(){go(cur()+1)};
    var t; g.addEventListener('scroll',function(){cancelAnimationFrame(t);t=requestAnimationFrame(upd);},{passive:true});
    for(var k=0;k<imgs.length;k++){(function(k){imgs[k].onclick=function(){go(k+1)};})(k);}
    upd();
  }
  function all(){var gs=document.querySelectorAll('.m-gallery');for(var i=0;i<gs.length;i++)setup(gs[i]);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
})();
