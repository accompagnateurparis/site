/* Alerte WhatsApp à chaque demande de réservation (CallMeBot, gratuit, usage personnel).
   Renseigner WA_PHONE (format +33612345678) et WA_KEY pour l'activer. Vide = désactivé. */
(function(){
  var WA_PHONE = '+33780993039';
  var WA_KEY = '8220557';
  window.alerteWA = function(data){
    try{
      if(!WA_PHONE || !WA_KEY) return;
      var host = location.hostname.replace(/^www\./,'');
      var site = /metz/.test(host+location.pathname) ? 'Metz' : /nancy/.test(host+location.pathname) ? 'Nancy' : 'Paris';
      var prive = /gentlemansurmesure/.test(host) ? ' (site privé)' : '';
      var g = function(k, n){ return (data.get(k)||'').toString().split(' (')[0].slice(0, n||30); };
      // Message court : CallMeBot refuse (erreur 403) les messages trop longs (~280 caractères).
      var txt = ('🔔 Demande ' + site + prive +
        '\n' + g('prenom', 20) + ' – ' + (g('urgence', 25) || 'urgence ?') +
        '\n' + (g('activite_autre') || g('activite')) +
        '\n' + g('date', 10) + ' ' + g('heure', 5) +
        '\nVoir e-mail').slice(0, 160);
      var u = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(WA_PHONE) + '&text=' + encodeURIComponent(txt) + '&apikey=' + encodeURIComponent(WA_KEY);
      var img = new Image(); img.src = u;
    }catch(e){}
  };
})();
