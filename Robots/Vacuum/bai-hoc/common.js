const $=i=>document.getElementById(i),f=(n,d=1)=>n.toLocaleString('vi-VN',{maximumFractionDigits:d}),T=(i,s)=>$(i).textContent=s,v=i=>+$(i).value,c=i=>$(i).checked,show=(i,b)=>$(i).classList.toggle('off',!b);
const on=(ids,fn)=>{ids.split(' ').forEach(i=>['input','change'].forEach(e=>$(i).addEventListener(e,fn)));fn()};
const pick=(...ids)=>ids.findIndex(c);
const speed=(i,s)=>$(i).style.animationDuration=s+'s';
// Vẽ đồ thị y = fn(x) và chấm vị trí x hiện tại
const plot=(id,fn,xm,ym,x)=>{const X=a=>50+a/xm*300,Y=a=>174-Math.min(a,ym)/ym*140;let d='';for(let k=0;k<=150;k++)d+=(k?'L':'M')+X(k*xm/150)+' '+Y(fn(k*xm/150));$(id+'p').setAttribute('d',d);$(id+'d').setAttribute('cx',X(x));$(id+'d').setAttribute('cy',Y(fn(x)));$(id+'l').setAttribute('d','M'+X(x)+' 174V'+Y(fn(x))+'H50')};
