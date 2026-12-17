const crypto=require('crypto');
function checkNum(code,value){var s='PARTNERS-TAXI|'+code+'|'+value+'|razitko';var h=7;for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))%100000;}return String(h).padStart(5,'0');}
function makeCode(secret,seed){var abc='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';var h=crypto.createHmac('sha256',secret).update(seed).digest();var out='PT-';for(var i=0;i<4;i++)out+=abc[h[i]%abc.length];out+='-';for(var j=4;j<8;j++)out+=abc[h[j]%abc.length];return out;}
module.exports=function(req,res){
var q=req.query||{};
var session=String(q.session||'');
var value=Number(q.value||0);
if(!/^cs_[A-Za-z0-9_]+$/.test(session)||!(value>0)||value>100000)return res.status(400).json({error:'bad request'});
var secret=process.env.STRIPE_WEBHOOK_SECRET;
if(!secret)return res.status(500).json({error:'missing secret'});
var code=makeCode(secret,session+':0')+'-'+value;
var validTo=new Date(Date.now()+365*24*3600*1000).toISOString();
res.setHeader('Cache-Control','no-store');
return res.status(200).json({coupons:[{code:code,value:value,balance:value,check:checkNum(code,value),validTo:validTo}]});
};
