const crypto=require('crypto');const _fetch=global.fetch;global.fetch=function(u,o){o=o||{};if(!o.signal)o.signal=AbortSignal.timeout(15000);return _fetch(u,o);};
const LINKS={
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
function checkNum(code,value){var s='PARTNERS-TAXI|'+code+'|'+value+'|razitko';var h=7;for(var i=0;i<s.length;i++){h=((h<<5)-h+s.charCodeAt(i))>>>0;}return 10000+(h%90000);}
function makeCode(secret,seed){var abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';var h=crypto.createHmac('sha256',secret).update(seed).digest();var p='';for(var i=0;i<8;i++)p+=abc[h[i]%abc.length];return 'PT-'+p;}
function readRaw(req){if(req.body)return Promise.resolve(Buffer.isBuffer(req.body)?req.body:Buffer.from(typeof req.body==='string'?req.body:JSON.stringify(req.body)));return new Promise(function(resolve){var chunks=[];var done=false;function fin(){if(!done){done=true;resolve(Buffer.concat(chunks));}}req.on('data',function(c){chunks.push(c);});req.on('end',fin);req.on('error',fin);setTimeout(fin,5000);});}
const tls=require('tls');var CRLF=String.fromCharCode(13,10);async function sendSmtp(to,subject,text){var host=process.env.SMTP_HOST||'smtp.seznam.cz';var port=parseInt(process.env.SMTP_PORT||'465',10);var user=process.env.SMTP_USER||'doprava@partners-taxi.cz';var pass=process.env.SMTP_PASS;if(!pass)throw new Error('missing SMTP_PASS');var rcpts=[to];if(to.toLowerCase()!=='doprava@partners-taxi.cz')rcpts.push('doprava@partners-taxi.cz');var sock=tls.connect(port,host,{servername:host});sock.setEncoding('utf8');sock.setTimeout(15000,function(){sock.destroy(new Error('smtp timeout'));});var buf='';var waiters=[];var ready=[];sock.on('data',function(d){buf+=d;var lines=buf.split(CRLF);buf=lines.pop();lines.forEach(function(line){if(line&&line[3]!=='-'){if(waiters.length)waiters.shift()(line);else ready.push(line);}});});function cmd(line){return new Promise(function(resolve){if(!line&&ready.length)return resolve(ready.shift());waiters.push(resolve);if(line)sock.write(line+CRLF);});}async function expect(line){var r=await cmd(line);if(r[0]!=='2'&&r[0]!=='3')throw new Error('smtp '+r);return r;}await expect();await expect('EHLO partners-taxi.cz');await expect('AUTH LOGIN');await expect(Buffer.from(user).toString('base64'));await expect(Buffer.from(pass).toString('base64'));await expect('MAIL FROM:<'+user+'>');for(var i=0;i<rcpts.length;i++)await expect('RCPT TO:<'+rcpts[i]+'>');await expect('DATA');var subj='=?UTF-8?B?'+Buffer.from(subject).toString('base64')+'?=';var head=['From: Partners Taxi <'+user+'>','To: '+to];if(rcpts.length>1)head.push('Cc: doprava@partners-taxi.cz');head.push('Reply-To: doprava@partners-taxi.cz','Subject: '+subj,'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',Buffer.from(text).toString('base64'),'.');await expect(head.join(CRLF));sock.write('QUIT'+CRLF);sock.end();}async function sendResend(to,subject,text){var r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:'Partners Taxi <doprava@partners-taxi.cz>',to:[to],cc:to==='doprava@partners-taxi.cz'?undefined:['doprava@partners-taxi.cz'],subject:subject,text:text})});if(!r.ok)throw new Error('resend '+r.status+' '+(await r.text()));}function sendSmtpMail(url,opts){var b=JSON.parse(opts.body);return sendResend(b.email,b._subject,b.zprava).then(function(){return{ok:true,status:200,text:async function(){return '';}};},function(e){return{ok:false,status:502,text:async function(){return String(e&&e.message||e);}};});}module.exports=async function(req,res){
async function sendResend(to,subject,text){var r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'Authorization':'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:'Partners Taxi <doprava@partners-taxi.cz>',to:[to],cc:to==='doprava@partners-taxi.cz'?undefined:['doprava@partners-taxi.cz'],subject:subject,text:text})});if(!r.ok)throw new Error('resend '+r.status+' '+(await r.text()));}function sendSmtpMail(url,opts){var b=JSON.parse(opts.body);return sendResend(b.email,b._subject,b.zprava).then(function(){return{ok:true,status:200,text:async function(){return '';}};},function(e){return{ok:false,status:502,text:async function(){return String(e&&e.message||e);}};});}module.exports=async function(req,res){if(req.method!=='POST')return res.status(405).json({error:'method'});
function sendSmtpMail(url,opts){var b=JSON.parse(opts.body);return sendResend(b.email,b._subject,b.zprava).then(function(){return{ok:true,status:200,text:async function(){return'';}};}).catch(function(e){return{ok:false,status:502,text:async function(){return String(e&&e.message||e);}};});}module.exports=async function(req,res){try{console.log('webhook start');var secret=process.env.STRIPE_WEBHOOK_SECRET;
module.exports=async function(req,res){try{console.log('webhook start');var secret=process.env.STRIPE_WEBHOOK_SECRET;if(!secret)return res.status(500).json({error:'missing STRIPE_WEBHOOK_SECRET'});
var raw=await readRaw(req);console.log('raw',raw.length);
var sig=String(req.headers['stripe-signature']||'');
var parts={};sig.split(',').forEach(function(p){var i=p.indexOf('=');parts[p.slice(0,i)]=p.slice(i+1);});
var expected=crypto.createHmac('sha256',secret).update(parts.t+'.'+raw.toString('utf8')).digest('hex');
var given=parts.v1||'';
if(!parts.t||Math.abs(Date.now()/1000-Number(parts.t))>300||given.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(given),Buffer.from(expected)))return res.status(400).json({error:'signature'});
var event=JSON.parse(raw.toString('utf8'));
if(event.type!=='checkout.session.completed')return res.status(200).json({ok:true,ignored:event.type});
var s=event.data.object;
if(s.payment_status!=='paid')return res.status(200).json({ok:true,unpaid:true});
var item=LINKS[s.payment_link];
if(!item&&s.payment_link==='plink_1UnXHYAYYuX7GIn0f9bUp47y'){var amt=Math.round(s.amount_total)/100;item={type:'gift',value:amt,price:amt};}if(!item)return res.status(200).json({ok:true,unknown_link:s.payment_link});
if(!item)return res.status(200).json({ok:true,unknown_link:s.payment_link});var qty=Math.round((s.amount_total||0)/(item.price*100));
if(qty<1||qty>20||Math.round(qty*item.price*100)!==s.amount_total)return res.status(400).json({error:'amount'});
var email=(s.customer_details&&s.customer_details.email)||s.customer_email||'';
var name=(s.customer_details&&s.customer_details.name)||'';
var phone=(s.customer_details&&s.customer_details.phone)||'';
var now=Date.now();var exp=new Date(now);exp.setFullYear(exp.getFullYear()+1);
var coupons=[];
for(var i=0;i<qty;i++){
var code=makeCode(secret,s.id+':'+i);
var key='stripe_'+String(s.id).replace(/[^A-Za-z0-9_-]/g,'')+'_'+i;
var url=DB+'/contracts/'+key+'.json';
var existing=await (await fetch(url)).json();
if(!existing){
var data={coupon:true,v:2,stamp:'Partners Taxi',code:code,value:item.value,balance:item.value,active:true,type:item.type,history:[{type:'activate',amount:item.value,at:now,note:'Stripe platba '+s.id}],check:checkNum(code,item.value),createdAt:now,expiresAt:exp.getTime(),buyer:name,email:email,phone:phone,stripeSession:s.id};
var label=item.type==='senior'?'Senior taxi kupón 65+ ':'Dárkový kupón ';
var contract={name:code,from:'Kupón',to:'Partners Taxi',route:label+item.value+' Kč – Stripe',date:new Date(now).toISOString().slice(0,10),note:JSON.stringify(data),status:'done',source:'stripe',orderCode:code,createdAt:now,customerName:name,customerEmail:email,customerPhone:phone,stripeSession:s.id,stripeEmailSent:false};
var put=await fetch(url,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(contract)});
if(!put.ok)return res.status(502).json({error:'firebase',status:put.status});
existing=contract;}
coupons.push({code:code,key:key,sent:!!existing.stripeEmailSent});}
if(email&&coupons.some(function(c){return !c.sent;})){
var lines=coupons.map(function(c){return 'Kupón '+item.value+' Kč: '+c.code;}).join('\n');
var text='Dobrý den'+(name?' '+name:'')+',\n\nděkujeme za platbu. Váš aktivovaný '+(item.type==='senior'?'senior taxi kupón 65+':'dárkový kupón')+' Partners Taxi je připraven:\n\n'+lines+'\n\nPlatnost: 12 měsíců od nákupu, do '+exp.toLocaleDateString('cs-CZ')+'. Kupón lze čerpat po částech a převést na jinou osobu'+(item.type==='senior'?' ve věku 65+; nárok se prokazuje při jízdě':'')+'. Nelze kombinovat s víkendovou akcí.\nPři objednávce uveďte kód kupónu. Tel.: 774 419 608, e-mail: doprava@partners-taxi.cz, web: partners-taxi.cz\n\nPartners Taxi Varnsdorf';
var mail=await sendSmtpMail('smtp',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','Origin':'https://partners-taxi.cz','Referer':'https://partners-taxi.cz/'},body:JSON.stringify({name:name||'Zákazník Partners Taxi',email:email,_subject:'Aktivovaný kupón Partners Taxi '+item.value+' Kč',_template:'table',_replyto:'doprava@partners-taxi.cz',_autoresponse:text,zprava:text,kupon:coupons.map(function(c){return c.code;}).join(', '),hodnota:item.value+' Kč',stripe_session:s.id})});
if(!mail.ok){var mb='';try{mb=(await mail.text()).slice(0,500);}catch(e){}return res.status(502).json({error:'email',status:mail.status,body:mb});}
for(var k=0;k<coupons.length;k++){await fetch(DB+'/contracts/'+coupons[k].key+'/stripeEmailSent.json',{method:'PUT',headers:{'Content-Type':'application/json'},body:'true'});}}
return res.status(200).json({ok:true,coupons:coupons.map(function(c){return c.code;})});};};};
}catch(e){console.error(e);return res.status(500).json({error:String(e&&e.message||e)});}};module.exports.config={api:{bodyParser:false}};
