const DB='https://taxi-varnsdorf-774419608-default-rtdb.firebaseio.com';
module.exports=async function(req,res){
var session=String((req.query&&req.query.session)||'');
if(!/^cs_[A-Za-z0-9_]+$/.test(session))return res.status(400).json({error:'bad session'});
var coupons=[];
for(var i=0;i<20;i++){
var key='stripe-'+session+'_'+i;
var r=await fetch(DB+'/contracts/'+encodeURIComponent(key)+'.json',{signal:AbortSignal.timeout(15000)});
if(!r.ok)break;
var c=await r.json();
if(!c)break;
try{var d=JSON.parse(c.note);coupons.push({code:d.couponCode,value:d.value,balance:d.balance,check:d.check,validTo:d.validTo,name:d.customerName});}catch(e){}
}
if(!coupons.length)return res.status(404).json({error:'not found yet'});
res.setHeader('Cache-Control','no-store');
return res.status(200).json({coupons:coupons});
};
