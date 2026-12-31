/* Partners Taxi: stav ridice, objednavka z webu/chatu a GPS az po potvrzeni ridicem. */
(function () {
  'use strict';
  var DB = 'https://taxi-varnsdorf-774419608-default-rtdb.firebaseio.com';
  var REASONS = {zakazka:'vyjetý na zakázce', prace:'v práci', bolt:'na jízdě Bolt', pryc:'jedu pryč'};
  var trackingTimer = null; var driverActive = null; var ORDER_EMAIL = 'doprava@partners-taxi.cz'; var ORDER_PHONE = '774 419 608';
  function el(tag,id,css){var e=document.createElement(tag);if(id)e.id=id;if(css)e.style.cssText=css;return e;}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function fmtTime(ts){try{return new Date(ts).toLocaleTimeString('cs-CZ',{hour:'2-digit',minute:'2-digit'});}catch(e){return '';}}
  function ensureBanner(){
    var b=document.getElementById('pt-driver-status');
    if(!b){b=el('div','pt-driver-status','position:sticky;top:0;z-index:9998;text-align:center;padding:10px 14px;font:700 15px system-ui,sans-serif;background:#111;color:#fff;border-bottom:2px solid #22c55e');b.textContent='Stav řidiče se načítá…';document.body.insertBefore(b,document.body.firstChild);}
    return b;
  }
  function isDriverActive(d){return !!(d&&(d.online===true||d.isOnline===true));} function fetchDriverActive(){return fetch(DB+'/driver_status.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(d){driverActive=isDriverActive(d);updateOrderButton();return driverActive;}).catch(function(){driverActive=false;updateOrderButton();return false;});} function syncTopbar(){var bar=document.querySelector('[data-online]');if(!bar)return;bar.style.display='';} function updateOrderButton(){syncTopbar();var btn=document.getElementById('pt-online-order');if(!btn||btn.dataset.sent)return;if(driverActive===false){btn.textContent='Odeslat objednávku e-mailem';btn.style.background='#450a0a';btn.style.borderColor='#ef4444';}else{btn.textContent='Odeslat objednávku online';btn.style.background='#052e16';btn.style.borderColor='#22c55e';}} function loadStatus(){
    fetch(DB+'/driver_status.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(d){
      var b=ensureBanner();
      if(!d){driverActive=false;updateOrderButton();b.style.background='#450a0a';b.style.borderBottomColor='#ef4444';b.innerHTML='🔴 OFFLINE – aplikace Řidič není aktivní. Objednávka z webu bude odeslána na e-mail '+ORDER_EMAIL+' a musí být potvrzena telefonicky na <a style="color:#fca5a5" href="tel:+420774419608">774 419 608</a>.';return;}
      driverActive=isDriverActive(d);updateOrderButton();if(driverActive){
        b.style.background='#052e16';b.style.borderBottomColor='#22c55e';
        b.innerHTML='🟢 ONLINE – řidič je k dispozici. Objednávku odešlete online nebo volejte <a style="color:#4ade80" href="tel:+420774419608">774 419 608</a>.';
      }else{
        var reason=REASONS[d.reason]||d.reasonLabel||'';
        b.style.background='#450a0a';b.style.borderBottomColor='#ef4444';
        if(d.reason==='zakazka') b.innerHTML='🔴 OFFLINE – vyjetý na zakázce. Objednávka z webu bude odeslána na e-mail '+ORDER_EMAIL+' a musí být potvrzena telefonicky na <a style="color:#fca5a5" href="tel:+420774419608">774 419 608</a>.';
        else b.innerHTML='🔴 OFFLINE – aplikace Řidič není aktivní'+(reason?' ('+esc(reason)+')':'')+'. Objednávka z webu bude odeslána na e-mail '+ORDER_EMAIL+' a musí být potvrzena telefonicky na <a style="color:#fca5a5" href="tel:+420774419608">774 419 608</a>.';
      }
    }).catch(function(){driverActive=false;updateOrderButton();var b=ensureBanner();b.style.background='#450a0a';b.style.borderBottomColor='#ef4444';b.innerHTML='🔴 OFFLINE – aplikace Řidič není aktivní. Objednávka z webu bude odeslána na e-mail '+ORDER_EMAIL+' a musí být potvrzena telefonicky na <a style="color:#fca5a5" href="tel:+420774419608">774 419 608</a>.';});
  }
  function ensurePanel(){
    var p=document.getElementById('pt-tracking');
    if(!p){p=el('div','pt-tracking','position:fixed;left:14px;bottom:14px;z-index:9999;max-width:min(92vw,380px);background:#0b0f0c;color:#fff;border:2px solid #22c55e;border-radius:16px;padding:14px 16px;font:500 15px/1.45 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)');document.body.appendChild(p);}
    return p;
  }
  function showTracking(token){
    if(!/^[A-Za-z0-9_-]{32,64}$/.test(token||''))return;
    var p=ensurePanel();p.style.borderColor='#22c55e';p.style.background='#0b0f0c';
    var link=location.pathname+'?objednavka='+encodeURIComponent(token);
    function render(html){p.innerHTML=html+'<div style="margin-top:8px;font-size:13px"><a style="color:#4ade80" href="'+link+'">Odkaz na sledování této objednávky</a></div>';}
    render('⏳ Objednávka <b>čeká na potvrzení řidiče</b>. GPS auta se ukáže až po potvrzení Davidem v aplikaci Řidič.');
    function poll(){
      fetch(DB+'/order_tracking/'+encodeURIComponent(token)+'.json',{cache:'no-store'})
      .then(function(r){if(!r.ok)throw new Error('expired');return r.json();})
      .then(function(d){
        if(!d||d.status==='waiting') render('⏳ Objednávka '+esc(d&&d.orderCode?d.orderCode:'')+' <b>čeká na potvrzení řidiče</b>. Ještě není potvrzená a GPS auta se zatím nezobrazuje.');
        else if(d.status==='confirmed'&&d.location&&isFinite(d.location.lat)&&isFinite(d.location.lng)){
          var lat=Number(d.location.lat),lng=Number(d.location.lng);
          render('✅ Objednávka '+esc(d.orderCode||'')+' je <b>potvrzená řidičem</b>.<br>📍 GPS auta: '+lat.toFixed(5)+', '+lng.toFixed(5)+' (aktualizováno '+fmtTime(d.location.updatedAt)+')<br><a style="color:#4ade80;font-weight:700" target="_blank" rel="noopener" href="https://www.google.com/maps?q='+lat+','+lng+'">Zobrazit auto na mapě</a>');
        }
        else if(d.status==='confirmed') render('✅ Objednávka '+esc(d.orderCode||'')+' je <b>potvrzená řidičem</b>. GPS auta se načítá – řidič musí mít v mobilu povolenou polohu.');
        else if(d.status==='cancelled') render('Objednávka '+esc(d.orderCode||'')+' byla zrušena. Volejte <a style="color:#4ade80" href="tel:+420774419608">774 419 608</a>.');
        else render('Objednávka '+esc(d.orderCode||'')+' je vyřízená. Děkujeme.');
      }).catch(function(){render('Odkaz na sledování už není platný. Volejte <a style="color:#4ade80" href="tel:+420774419608">774 419 608</a>.');});
    }
    poll();
    if(trackingTimer)clearInterval(trackingTimer);
    trackingTimer=setInterval(poll,5000);
  }
  function randomToken(){var a=new Uint8Array(24);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(x){return ('0'+x.toString(16)).slice(-2);}).join('');}
  function sendOrderEmail(o,code,active){return fetch('https://formsubmit.co/ajax/'+ORDER_EMAIL,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:o.name||'Objednávka z webu Partners Taxi',_subject:'Objednávka z webu '+code+' – '+(o.name||'')+' – tel. '+(o.phone||'')+(active?' – záloha, objednávka je i v aplikaci Řidič':' – aplikace Řidič není aktivní'),Kod:code,Jmeno_cestujiciho:o.name||'',Telefon_cestujiciho:o.phone||'',ODKUD:o.from||'',KAM:o.to||'',Trasa:o.route||o.text||'',Telefon:o.phone||'',Zprava:o.text||'',Zdroj:o.source||'',Cas:new Date().toLocaleString('cs-CZ'),Poznamka:active?'Záložní e-mail. Objednávka je zapsaná i v aplikaci Řidič a čeká na potvrzení řidiče.':'Aplikace Řidič není aktivní. Objednávka je zapsaná i v aplikaci Řidič. Zákazník byl vyzván, aby objednávku potvrdil telefonicky na 774 419 608.',_template:'table',_captcha:'false'})}).then(function(r){if(!r.ok)throw new Error('email');return r.json().catch(function(){return {};});}).then(function(d){if(d&&(d.success===false||d.success==='false'))throw new Error('email');return true;});} function showEmailNotice(code){var p=ensurePanel();p.style.borderColor='#ef4444';p.style.background='#450a0a';p.innerHTML='📧 Objednávka <b>'+esc(code)+'</b> byla odeslána e-mailem na <b>'+ORDER_EMAIL+'</b>, protože aplikace Řidič není aktivní.<br><b>⚠️ Objednávka musí být potvrzena telefonicky na <a style="color:#fca5a5;font-weight:800" href="tel:+420774419608">774 419 608</a>.</b> Prosím zavolejte na toto číslo, jinak objednávka neplatí.';} function createOrder(o){
    var token=randomToken();
    var code='PT-'+Math.floor(100000+Math.random()*900000);
    var now=Date.now();
    function settle(p){return p.then(function(){return true;},function(){return false;});}
    return fetchDriverActive().then(function(active){
      var appOrder=fetch(DB+'/order_tracking/'+token+'.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:'waiting',orderCode:code,createdAt:now,expiresAt:now+12*60*60*1000})})
      .then(function(r){if(!r.ok)throw new Error('tracking');
        return fetch(DB+'/contracts.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:o.name||'',phone:o.phone,from:o.from||'',to:o.to||'',route:o.route||'',text:o.text||'',message:o.text||'',note:o.note||'',status:'new',source:o.source,createdAt:now,trackingToken:token,orderCode:code})});
      }).then(function(r){if(!r.ok)throw new Error('contract');return true;});
      var emailOrder=sendOrderEmail(o,code,active);
      return Promise.all([settle(appOrder),settle(emailOrder)]).then(function(results){
        var inApp=results[0], byEmail=results[1];
        if(!inApp&&!byEmail)throw new Error('order');
        if(inApp){try{history.replaceState(null,'',location.pathname+'?objednavka='+token);}catch(e){}showTracking(token);}
        if(!active)showEmailNotice(code);
        return {code:code,via:inApp&&byEmail?'app+email':(inApp?'app':'email'),offline:!active,inApp:inApp,byEmail:byEmail};
      });
    });
  }
  function chatMsg(text,cls){var box=document.getElementById('pt-chat-msgs');if(!box)return;var d=document.createElement('div');d.className='pt-msg '+cls;d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;}
  document.addEventListener('submit',function(ev){
    var input=document.getElementById('pt-chat-input');
    if(!input||!ev.target.contains(input))return;
    var text=(input.value||'').trim();
    var m=text.match(/(\+420|00420|420)?[\s-]?(\d{3})[\s-]?(\d{3})[\s-]?(\d{3})/);
    /* Chat povazuje za objednavku kazdou delsi zpravu s telefonem; zachytit vsechny, jinak puvodni saveOrder nesplni pravidla contracts (chybi trackingToken/orderCode a createdAt neni cislo). */   var looksOrder=m&&(text.length>15||/taxi|odvoz|objedn|test|jízda|jizda/i.test(text));
    if(!looksOrder)return;
    ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
    var phone=((m[1]?'+420 ':'')+m[2]+' '+m[3]+' '+m[4]);
    input.value='';
    chatMsg(text,'pt-user');
    var name=passengerName();if(!name){chatMsg('Prosím vyplňte pole Jméno cestujícího nad chatem a objednávku odešlete znovu. Objednávka musí ukazovat jméno i telefon cestujícího.','pt-bot');var nf=document.getElementById('pt-chat-name');if(nf)nf.focus();return;}chatMsg('Odesílám objednávku…','pt-bot');
    createOrder({name:name,phone:phone,route:text,text:'Jméno cestujícího: '+name+', telefon: '+phone+', objednávka: '+text,source:'web-chat'})
      .then(function(res){if(res.offline){chatMsg('Objednávka '+res.code+' byla odeslána e-mailem na doprava@partners-taxi.cz, protože aplikace Řidič není aktivní. ⚠️ Objednávka musí být potvrzena telefonicky na 774 419 608 – prosím zavolejte na toto číslo, jinak objednávka neplatí.','pt-bot');return;}chatMsg('Objednávka '+res.code+' byla odeslána řidiči a čeká na jeho potvrzení. Zatím není potvrzená. Až ji David v aplikaci Řidič potvrdí tlačítkem „Potvrdit objednávku“, uvidíte zde potvrzení i GPS auta. Odkaz na sledování máte vlevo dole.','pt-bot');})
      .catch(function(){chatMsg('Objednávku se nepodařilo odeslat. Prosím volejte 774 419 608.','pt-bot');});
  },true);
  function passengerName(){var a=document.getElementById('pt-passenger-name'),b=document.getElementById('pt-chat-name');return ((a&&a.value.trim())||(b&&b.value.trim())||'');}function makeNameField(id,css){var w=el('div',id+'-wrap',css);var l=el('label',null,'display:block;margin:0 0 6px;font:700 11px system-ui,sans-serif;letter-spacing:.08em;color:#d97706');l.htmlFor=id;l.textContent='JMÉNO CESTUJÍCÍHO *';var i=el('input',id,'display:block;width:100%;box-sizing:border-box;padding:13px 15px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:#111;color:#fff;font:inherit;outline:none');i.type='text';i.name='jmeno_cestujiciho';i.placeholder='Jméno cestujícího *';i.setAttribute('aria-label','Jméno cestujícího');i.autocomplete='name';i.required=true;i.addEventListener('input',function(){var o=document.getElementById(id==='pt-passenger-name'?'pt-chat-name':'pt-passenger-name');if(o&&o.value!==i.value)o.value=i.value;});w.appendChild(l);w.appendChild(i);return w;}function ensureNameFields(){if(!document.getElementById('pt-passenger-name')){var inputs=Array.prototype.filter.call(document.querySelectorAll('input'),function(x){return x.offsetParent!==null&&!/pt-chat/.test(x.id||'');});var phone=inputs[2];if(phone){var anchor=phone.parentElement&&phone.parentElement.querySelectorAll('input').length===1?phone.parentElement:phone;anchor.after(makeNameField('pt-passenger-name','display:block;width:100%;box-sizing:border-box;grid-column:1/-1;margin:10px 0'));}}if(!document.getElementById('pt-chat-name')){var ci=document.getElementById('pt-chat-input');if(ci){var form=ci.closest?ci.closest('form'):ci.parentElement;if(form&&form.parentElement)form.parentElement.insertBefore(makeNameField('pt-chat-name','display:block;box-sizing:border-box;margin:8px 12px'),form);}}}function ensureOnlineButton(){
    if(document.getElementById('pt-online-order'))return;
    var links=document.querySelectorAll('a[href^="tel:"]'),target=null;
    for(var i=0;i<links.length;i++){if(/Objednat telefonicky/i.test(links[i].textContent||'')){target=links[i];break;}}
    if(!target)return;
    var btn=el('button','pt-online-order','display:block;width:100%;margin-top:10px;padding:14px;border-radius:999px;border:2px solid #22c55e;background:#052e16;color:#fff;font:800 16px system-ui,sans-serif;cursor:pointer');
    btn.type='button';btn.textContent='Odeslat objednávku online';
    target.parentNode.insertBefore(btn,target.nextSibling);updateOrderButton();
    btn.addEventListener('click',function(){
      var inputs=Array.prototype.filter.call(document.querySelectorAll('input'),function(x){return x.offsetParent!==null&&x.id!=='pt-passenger-name'&&!/pt-chat/.test(x.id||'');});
      var from=inputs[0]?inputs[0].value.trim():'';
      var to=inputs[1]?inputs[1].value.trim():'';
      var phone=inputs[2]?inputs[2].value.trim():'';
      var name=passengerName();if(!name||!from||!to||phone.replace(/\D/g,'').length<9){alert('Vyplňte prosím jméno cestujícího, ODKUD, KAM a svůj telefon, nebo volejte 774 419 608.');var nf=document.getElementById('pt-passenger-name');if(!name&&nf)nf.focus();return;}
      btn.disabled=true;btn.dataset.sent='1';btn.textContent='Odesílám objednávku… (může to chvíli trvat)';
      createOrder({name:name,phone:phone,from:from,to:to,route:from+' → '+to,text:'Jméno cestujícího: '+name+', telefon: '+phone+', '+from+' → '+to,source:'web-form'})
        .then(function(res){btn.dataset.sent='1';btn.textContent=res.offline?'Odesláno ('+res.code+') – potvrďte telefonicky na 774 419 608':'Odesláno ('+res.code+') – čeká na potvrzení řidiče';})
        .catch(function(){btn.disabled=false;btn.textContent='Odeslání selhalo – volejte 774 419 608';});
    });
  }
  function init(){
    ensureBanner();loadStatus();setInterval(loadStatus,15000);
    ensureNameFields();ensureOnlineButton();setInterval(function(){ensureNameFields();ensureOnlineButton();},2000);
    var token=new URLSearchParams(location.search).get('objednavka');
    if(token)showTracking(token);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
