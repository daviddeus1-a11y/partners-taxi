const crypto = require('crypto');
const LINKS = {
'plink_1UnKeUAYYuX7GIn0G56jBTwC':{type:'gift',value:500,price:500},
'plink_1UnKgSAYYuX7GIn0I0AysOon':{type:'gift',value:1000,price:850},
'plink_1UnKhuAYYuX7GIn0BYJMSYPy':{type:'gift',value:1500,price:1275},
'plink_1UnKjKAYYuX7GIn0id2BsIRO':{type:'gift',value:2000,price:1700},
'plink_1UnKkfAYYuX7GIn0sx489ssU':{type:'senior',value:1000,price:800},
'plink_1UnKm3AYYuX7GIn0eiuiSM4G':{type:'senior',value:1500,price:1200},
'plink_1UnKnJAYYuX7GIn0Ls7iwUNo':{type:'senior',value:2000,price:1600},
'plink_1UnKomAYYuX7GIn0dbsZDRvu':{type:'gift',value:1000,price:900},
'plink_1UnKqHAYYuX7GIn0Fb7bOzPr':{type:'gift',value:1500,price:1350},
'plink_1UnKrhAYYuX7GIn0CMb8zRQh':{type:'gift',value:2000,price:1800}};
const DB='https://taxi-varnsdorf-774419608-default-rtdb.firebaseio.com';
function checkNum(code,value){var s='PARTNERS-TAXI|'+code+'|'+value+'|razitko';var h=7;for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))%900000;}return String(h+100000);}
function makeCode(secret,seed){var abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';var h=crypto.createHmac('sha256',secret).update(seed).digest();var out='PT-';for(var i=0;i<4;i++)out+=abc[h[i]%abc.length];out+='-';for(var j=4;j<8;j++)out+=abc[h[j]%abc.length];return out;}
function readRaw(req){return new Promise(function(resolve){var chunks=[];var done=false;function fin(){if(!done){done=true;resolve(Buffer.concat(chunks));}}req.on('data',function(c){chunks.push(c);});req.on('end',fin);req.on('error',fin);setTimeout(fin,8000);});}
async function sendResend(to,subject,text,html,attachments){var r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:'Partners Taxi <doprava@partners-taxi.cz>',to:[to],cc:to==='doprava@partners-taxi.cz'?undefined:['doprava@partners-taxi.cz'],subject:subject,text:text,html:html,attachments:attachments}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw new Error('resend '+r.status+' '+(await r.text()));}
module.exports=async function(req,res){
try{
var secret=process.env.STRIPE_WEBHOOK_SECRET;
if(!secret)return res.status(500).json({error:'missing secret'});
var raw=await readRaw(req);
var sig=String(req.headers['stripe-signature']||'');
var parts={};sig.split(',').forEach(function(p){var i=p.indexOf('=');parts[p.slice(0,i)]=p.slice(i+1);});
var expected=crypto.createHmac('sha256',secret).update(parts.t+'.'+raw.toString('utf8')).digest('hex');
var given=parts.v1||'';
if(!parts.t||Math.abs(Date.now()/1000-Number(parts.t))>300||given.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(given),Buffer.from(expected)))return res.status(400).json({error:'bad signature'});
var event=JSON.parse(raw.toString('utf8'));
if(event.type!=='checkout.session.completed')return res.status(200).json({ok:true,ignored:event.type});
var s=event.data.object;
if(s.payment_status!=='paid')return res.status(200).json({ok:true,unpaid:true});
var item=LINKS[s.payment_link];
if(!item&&s.payment_link==='plink_1UnXHYAYYuX7GIn0f9bUp47y'){var amt=Math.round(s.amount_total)/100;item={type:'gift',value:amt,price:amt};}
if(!item)return res.status(200).json({ok:true,unknown_link:s.payment_link});
var qty=Math.round(s.amount_total/(item.price*100));
if(qty<1||qty>20||Math.round(qty*item.price*100)!==s.amount_total)return res.status(400).json({error:'amount mismatch'});
var email=(s.customer_details&&s.customer_details.email)||s.customer_email||'';
var name=(s.customer_details&&s.customer_details.name)||'';
var phone=(s.customer_details&&s.customer_details.phone)||'774419608';
var today=new Date();var validTo=new Date(today.getTime()+365*24*3600*1000);
var coupons=[];
for(var i=0;i<qty;i++){
var code=makeCode(secret,s.id+':'+i)+'-'+item.value;
var key='stripe-'+s.id+'_'+i;
var data={coupon:true,v:2,stamp:'Partners Taxi',code:code,active:true,history:[],expiresAt:validTo.getTime(),type:'coupon',couponCode:code,value:item.value,balance:item.value,price:item.price,couponType:item.type,check:checkNum(code,item.value),customerName:name,customerEmail:email,validFrom:today.toISOString(),validTo:validTo.toISOString(),createdAt:today.toISOString(),stripeSession:s.id,paymentLink:s.payment_link};
var token=crypto.createHmac('sha256',secret).update('track:'+key).digest('hex').slice(0,48);
var contract={phone:String(phone).slice(0,20),name:String(name).slice(0,100),note:JSON.stringify(data).slice(0,1000),price:item.price,text:'Kupón '+code+' v hodnotě '+item.value+' Kč',status:'new',source:'web-form',createdAt:Date.now(),trackingToken:token,orderCode:code.replace(/-/g,'').slice(0,20)};
var pr=await fetch(DB+'/contracts/'+encodeURIComponent(key)+'.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(contract),signal:AbortSignal.timeout(15000)});
if(!pr.ok){var body=await pr.text();console.error('db write',pr.status,body);}
if(pr.ok)if(pr.ok)coupons.push(data);
}
if(email&&coupons.length){
var lines=coupons.map(function(c){return 'Kupón '+c.couponCode+' v hodnotě '+c.value+' Kč, kontrolní číslo '+c.check;}).join('\n');
var text='Děkujeme za nákup kupónu Partners Taxi.\n\nVáš aktivovaný kupón:\n'+lines+'\n\nPlatnost 12 měsíců, čerpání po částech, převod na jinou osobu je možný. Kupón nelze kombinovat s víkendovou akcí.\nJízda na kupón ve Varnsdorfu stojí 70 Kč, dostupnost vozu je dle vytíženosti.\n\nPři objednání jízdy uveďte kód kupónu. Kontakt: 774 419 608, doprava@partners-taxi.cz, partners-taxi.cz';
var attachments=[];var blocks='';for(var k=0;k<coupons.length;k++){var c=coupons[k];try{var QR=require('qrcode');var png=await QR.toBuffer('https://partners-taxi.cz/ridic/?kupon='+c.couponCode+'&kontrola='+c.check,{width:260,margin:2});attachments.push({filename:'qr-kupon-'+c.couponCode+'.png',content:png.toString('base64'),content_id:'qr'+k});blocks+='<p><b>'+c.couponCode+'</b> v hodnotě '+c.value+' Kč, kontrolní číslo '+c.check+'</p><img src="cid:qr'+k+'" width="220" height="220" alt="QR kód kupónu">';}catch(e){console.error('qr',e);blocks+='<p><b>'+c.couponCode+'</b> v hodnotě '+c.value+' Kč, kontrolní číslo '+c.check+'</p>';}}var html='<div style="font-family:Arial,sans-serif"><h2>Děkujeme za nákup kupónu Partners Taxi 🎄</h2><p>Váš aktivovaný kupón:</p>'+blocks+'<p>QR kód ukažte řidiči při jízdě, nebo při objednání uveďte kód kupónu.</p><p>Platnost 12 měsíců, čerpání po částech, převod na jinou osobu je možný. Kupón nelze kombinovat s víkendovou akcí. Jízda na kupón ve Varnsdorfu stojí 70 Kč, dostupnost vozu je dle vytíženosti.</p><p>Kontakt: 774 419 608, doprava@partners-taxi.cz, partners-taxi.cz</p></div>';await sendResend(email,'Váš kupón Partners Taxi',text,html,attachments.length?attachments:undefined);
}
return res.status(200).json({ok:true,coupons:coupons.map(function(c){return c.couponCode;})});
}catch(e){console.error(e);return res.status(500).json({error:String(e&&e.message||e)});}
};
module.exports.config={api:{bodyParser:false}};
