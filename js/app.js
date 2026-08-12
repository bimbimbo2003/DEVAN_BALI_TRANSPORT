const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'translateY(0)'}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.journal,.route,.place-card,.gem,.experience-copy').forEach(x=>{x.style.opacity=0;io.observe(x)});document.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>img.classList.add('broken'),{once:true}));
const ubudSlides=[...document.querySelectorAll(".ubud-slide")];
const ubudDots=[...document.querySelectorAll(".ubud-dots i")];
let ubudIndex=0;
function showUbud(i){
  if(!ubudSlides.length)return;
  ubudIndex=(i+ubudSlides.length)%ubudSlides.length;
  ubudSlides.forEach((s,n)=>s.classList.toggle("active",n===ubudIndex));
  ubudDots.forEach((d,n)=>d.classList.toggle("active",n===ubudIndex));
}
document.querySelector(".ubud-prev")?.addEventListener("click",()=>showUbud(ubudIndex-1));
document.querySelector(".ubud-next")?.addEventListener("click",()=>showUbud(ubudIndex+1));
ubudDots.forEach((d,n)=>d.addEventListener("click",()=>showUbud(n)));
let ubudTimer=setInterval(()=>showUbud(ubudIndex+1),5000);
document.querySelector(".ubud-gallery")?.addEventListener("mouseenter",()=>clearInterval(ubudTimer));
document.querySelector(".ubud-gallery")?.addEventListener("mouseleave",()=>ubudTimer=setInterval(()=>showUbud(ubudIndex+1),5000));

const kintamaniSlides=[...document.querySelectorAll(".kintamani-slide")];
const kintamaniDots=[...document.querySelectorAll(".kintamani-dots i")];
let kintamaniIndex=0;
function showKintamani(i){
  if(!kintamaniSlides.length)return;
  kintamaniIndex=(i+kintamaniSlides.length)%kintamaniSlides.length;
  kintamaniSlides.forEach((s,n)=>s.classList.toggle("active",n===kintamaniIndex));
  kintamaniDots.forEach((d,n)=>d.classList.toggle("active",n===kintamaniIndex));
}
document.querySelector(".kintamani-prev")?.addEventListener("click",()=>showKintamani(kintamaniIndex-1));
document.querySelector(".kintamani-next")?.addEventListener("click",()=>showKintamani(kintamaniIndex+1));
kintamaniDots.forEach((d,n)=>d.addEventListener("click",()=>showKintamani(n)));
let kintamaniTimer=setInterval(()=>showKintamani(kintamaniIndex+1),5000);
document.querySelector(".kintamani-gallery")?.addEventListener("mouseenter",()=>clearInterval(kintamaniTimer));
document.querySelector(".kintamani-gallery")?.addEventListener("mouseleave",()=>kintamaniTimer=setInterval(()=>showKintamani(kintamaniIndex+1),5000));

const bedugulSlides=[...document.querySelectorAll(".bedugul-slide")];
const bedugulDots=[...document.querySelectorAll(".bedugul-dots i")];
let bedugulIndex=0;
function showBedugul(i){
  if(!bedugulSlides.length)return;
  bedugulIndex=(i+bedugulSlides.length)%bedugulSlides.length;
  bedugulSlides.forEach((s,n)=>s.classList.toggle("active",n===bedugulIndex));
  bedugulDots.forEach((d,n)=>d.classList.toggle("active",n===bedugulIndex));
}
document.querySelector(".bedugul-prev")?.addEventListener("click",()=>showBedugul(bedugulIndex-1));
document.querySelector(".bedugul-next")?.addEventListener("click",()=>showBedugul(bedugulIndex+1));
bedugulDots.forEach((d,n)=>d.addEventListener("click",()=>showBedugul(n)));
let bedugulTimer=setInterval(()=>showBedugul(bedugulIndex+1),5000);
document.querySelector(".bedugul-gallery")?.addEventListener("mouseenter",()=>clearInterval(bedugulTimer));
document.querySelector(".bedugul-gallery")?.addEventListener("mouseleave",()=>bedugulTimer=setInterval(()=>showBedugul(bedugulIndex+1),5000));

const gegerSlides=[...document.querySelectorAll(".geger-slide")];
const gegerDots=[...document.querySelectorAll(".geger-dots i")];
let gegerIndex=0;
function showGeger(i){
  if(!gegerSlides.length)return;
  gegerIndex=(i+gegerSlides.length)%gegerSlides.length;
  gegerSlides.forEach((s,n)=>s.classList.toggle("active",n===gegerIndex));
  gegerDots.forEach((d,n)=>d.classList.toggle("active",n===gegerIndex));
}
document.querySelector(".geger-prev")?.addEventListener("click",()=>showGeger(gegerIndex-1));
document.querySelector(".geger-next")?.addEventListener("click",()=>showGeger(gegerIndex+1));
gegerDots.forEach((d,n)=>d.addEventListener("click",()=>showGeger(n)));
document.querySelector(".open-geger")?.addEventListener("click",()=>document.querySelector("#geger")?.scrollIntoView({behavior:"smooth"}));
let gegerTimer=setInterval(()=>showGeger(gegerIndex+1),5000);
document.querySelector(".geger-gallery")?.addEventListener("mouseenter",()=>clearInterval(gegerTimer));
document.querySelector(".geger-gallery")?.addEventListener("mouseleave",()=>gegerTimer=setInterval(()=>showGeger(gegerIndex+1),5000));

const uluwatuSlides=[...document.querySelectorAll(".uluwatu-slide")];
const uluwatuDots=[...document.querySelectorAll(".uluwatu-dots i")];
let uluwatuIndex=0;
function showUluwatu(i){
  if(!uluwatuSlides.length)return;
  uluwatuIndex=(i+uluwatuSlides.length)%uluwatuSlides.length;
  uluwatuSlides.forEach((s,n)=>s.classList.toggle("active",n===uluwatuIndex));
  uluwatuDots.forEach((d,n)=>d.classList.toggle("active",n===uluwatuIndex));
}
document.querySelector(".uluwatu-prev")?.addEventListener("click",()=>showUluwatu(uluwatuIndex-1));
document.querySelector(".uluwatu-next")?.addEventListener("click",()=>showUluwatu(uluwatuIndex+1));
uluwatuDots.forEach((d,n)=>d.addEventListener("click",()=>showUluwatu(n)));
let uluwatuTimer=setInterval(()=>showUluwatu(uluwatuIndex+1),5000);
document.querySelector(".uluwatu-gallery")?.addEventListener("mouseenter",()=>clearInterval(uluwatuTimer));
document.querySelector(".uluwatu-gallery")?.addEventListener("mouseleave",()=>uluwatuTimer=setInterval(()=>showUluwatu(uluwatuIndex+1),5000));
