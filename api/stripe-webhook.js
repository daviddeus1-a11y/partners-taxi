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
function checkNum(code,value){var s='PARTNERS-TAXI|'+code+'|'+value+'|razitko';var h=7;for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))%100000;}return String(h).padStart(5,'0');}
function makeCode(secret,seed){var abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';var h=crypto.createHmac('sha256',secret).update(seed).digest();var out='PT-';for(var i=0;i<4;i++)out+=abc[h[i]%abc.length];out+='-';for(var j=4;j<8;j++)out+=abc[h[j]%abc.length];return out;}
function readRaw(req){return new Promise(function(resolve){var chunks=[];var done=false;function fin(){if(!done){done=true;resolve(Buffer.concat(chunks));}}req.on('data',function(c){chunks.push(c);});req.on('end',fin);req.on('error',fin);setTimeout(fin,8000);});}
async function sendResend(to,subject,text){var r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:'Partners Taxi <doprava@partners-taxi.cz>',to:[to],cc:to==='doprava@partners-taxi.cz'?undefined:['doprava@partners-taxi.cz'],subject:subject,text:text}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw new Error('resend '+r.status+' '+(await r.text()));}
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
var today=new Date();var validTo=new Date(today.getTime()+365*24*3600*1000);
var coupons=[];
for(var i=0;i<qty;i++){
var code=makeCode(secret,s.id+':'+i)+'-'+item.value;
var key='stripe-'+s.id+'_'+i;
var existing=null;
try{var er=await fetch(DB+'/contracts/'+encodeURIComponent(key)+'.json',{signal:AbortSignal.timeout(15000)});if(er.ok)existing=await er.json();}catch(e){}
if(existing&&existing.note){try{var d=JSON.parse(existing.note);if(d&&d.couponCode)code=d.couponCode;}catch(e){}}
var data={type:'coupon',couponCode:code,value:item.value,balance:item.value,price:item.price,couponType:item.type,check:checkNum(code,item.value),customerName:name,customerEmail:email,validFrom:today.toISOString(),validTo:validTo.toISOString(),createdAt:today.toISOString(),stripeSession:s.id,paymentLink:s.payment_link};
var contract=existing||{type:'coupon',clientName:name,clientEmail:email,amount:item.price,note:JSON.stringify(data),status:'active',createdAt:today.toISOString(),source:'stripe'};
if(!existing){var pr=await fetch(DB+'/contracts/'+encodeURIComponent(key)+'.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(contract),signal:AbortSignal.timeout(15000)});if(!pr.ok)throw new Error('db '+pr.status+' '+(await pr.text()));}
coupons.push(data);
}
if(email){
var lines=coupons.map(function(c){return 'Kupón '+c.couponCode+' v hodnotě '+c.value+' Kč, kontrolní číslo '+c.check;}).join('\n');
var text='Děkujeme za nákup kupónu Partners Taxi.\n\nVáš aktivovaný kupón:\n'+lines+'\n\nPlatnost 12 měsíců, čerpání po částech, převod na jinou osobu je možný. Kupón nelze kombinovat s víkendovou akcí.\nJízda na kupón ve Varnsdorfu stojí 70 Kč, dostupnost vozu je dle vytíženosti.\n\nPři objednání jízdy uveďte kód kupónu. Kontakt: 774 419 608, doprava@partners-taxi.cz, partners-taxi.cz';
await sendResend(email,'Váš kupón Partners Taxi',text);
}
return res.status(200).json({ok:true,coupons:coupons.map(function(c){return c.couponCode;})});
}catch(e){console.error(e);return res.status(500).json({error:String(e&&e.message||e)});}
};
module.exports.config={api:{bodyParser:false}};
