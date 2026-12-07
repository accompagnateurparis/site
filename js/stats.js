(function(){
  var NAME='accompagnateurparis';
  window.goatcounter = window.goatcounter || {};
  var s=document.createElement('script');
  s.async=true; s.src='https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter','https://'+NAME+'.goatcounter.com/count');
  document.head.appendChild(s);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-lp]'); if(!a)return;
    if(window.goatcounter&&window.goatcounter.count){
      window.goatcounter.count({path:'clic-'+a.getAttribute('data-lp'),title:'Clic vers le site depuis '+a.getAttribute('data-lp'),event:true});
    }
  },true);
})();
