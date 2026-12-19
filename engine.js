function nums(s,n){const a=s.trim().split(/[,\n]/);if((n&&a.length!==n)||a.some(x=>!x.trim()||!Number.isFinite(+x)||+x<0))throw Error('Check the number of values and use nonnegative numbers');return a.map(Number)}

function round(x){if(!Number.isFinite(x))throw Error('Numbers outside supported range');return +x.toFixed(8)}

function run(s){
 const [x,y,f,...sizes]=nums(s);if(!x||!y||f>=100||!sizes.length||sizes.includes(0))throw Error('Check reserves, fees and trade sizes')
 return sizes.map(a=>{const net=a*(1-f/100),out=y*net/(x+net);return [a,round(out),round(100*(1-out*x/(a*y)))]})
}
if(typeof module!=="undefined")module.exports=run;
