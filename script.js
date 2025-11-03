// Type-writer hero text
const txts=["Unity Game Developer","C++ Problem Solver","Python Automator","Creator of Things"];
let i=0,j=0,c=0,dest=document.querySelector(".type-wrap"),cursor=document.querySelector(".cursor");
function loop(){
  const cur=txts[i];
  if(c%2){dest.textContent=cur.slice(0,j-1);j--}else{dest.textContent=cur.slice(0,j+1);j++}
  if(j===cur.length+5){c++}else if(j<0){c++;i=(i+1)%txts.length;j=0}
  setTimeout(loop,c%2?80:120);
}
loop();

// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("show",e.isIntersecting)),{threshold:.2});
document.querySelectorAll(".card,.proj,.tech-grid").forEach(el=>io.observe(el));