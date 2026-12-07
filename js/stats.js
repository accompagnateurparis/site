(function(){
  var NAME='accompagnateurparis';
  window.goatcounter = window.goatcounter || {};
  var H=location.hostname.replace(/^www\./,'');
  if(H.indexOf('accompagnateurparis')<0){ window.goatcounter.path=function(p){return '/'+H+p;}; }
  var s=document.createElement('script');
  s.async=true; s.src='https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter','https://'+NAME+'.goatcounter.com/count');
  document.head.appendChild(s);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-lp]'); if(!a)return;
    if(window.goatcounter&&window.goatcounter.count){
      window.goatcounter.count({path:'clic-'+a.getAttribute('data-lp')+(H.indexOf('accompagnateurparis')<0?'-'+H:''),title:'Clic vers le site depuis '+a.getAttribute('data-lp'),event:true});
    }
  },true);
})();
