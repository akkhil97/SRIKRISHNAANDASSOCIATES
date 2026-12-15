export function estimate(mode,a,r,n,included){
 if(mode===2){
  const slab=[0,5,10,15,20,25,30].reduce((t,p,i)=>t+Math.max(0,Math.min(a-i*400000,i===6?Infinity:400000))*p/100,0)
  const tax=Math.min(slab,Math.max(0,a-1200000))
  return [Math.round(tax*1.04/10)*10,tax,tax*.04]
 }
 if(mode===1){
  const rate=r/1200
  const emi=rate?a*rate/(-Math.expm1(-n*Math.log1p(rate))):a/n
  return [emi,emi*n-a,emi*n]
 }
 const gst=included?a*r/(100+r):a*r/100
 return [gst,included?a-gst:a,included?a:a+gst]
}
