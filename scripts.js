const canvas=document.getElementById('fw');
const ctx=canvas.getContext('2d');
let particles=[];
function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}
resize();window.addEventListener('resize',resize);
function launch(x,y,color){
  for(let i=0;i<70;i++){
    const angle=Math.random()*Math.PI*2;const speed=Math.random()*4+1;
    particles.push({x:x??Math.random()*canvas.width,y:y??Math.random()*canvas.height*.5,
      vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-2,life:1,
      color:color??['#ff69b4','#ff006e','#ffb3d9','#ff85c2','#ffffff'][Math.floor(Math.random()*5)],
      size:Math.random()*2.5+1});
  }
}
function animate(){
  requestAnimationFrame(animate);ctx.clearRect(0,0,canvas.width,canvas.height);
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.06;p.life-=0.013;
    ctx.globalAlpha=p.life;ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});
  ctx.globalAlpha=1;
}
animate();
setTimeout(()=>{launch(canvas.width*.3,canvas.height*.3,'#ff69b4');launch(canvas.width*.7,canvas.height*.2,'#ff006e');},300);
setInterval(()=>launch(Math.random()*canvas.width,Math.random()*canvas.height*.4),2200);

const cont=document.getElementById('corazones');
const emojis=['💕','🌸','💗','🌺','💖','✨','🎀','🩷'];
function crearCorazon(){
  const el=document.createElement('div');
  el.className='corazon';
  el.textContent=emojis[Math.floor(Math.random()*emojis.length)];
  el.style.left=Math.random()*100+'vw';
  el.style.animationDuration=(Math.random()*6+4)+'s';
  el.style.animationDelay=(Math.random()*2)+'s';
  el.style.fontSize=(Math.random()*.7+.8)+'rem';
  cont.appendChild(el);
  setTimeout(()=>el.remove(),10000);
}
setInterval(crearCorazon,700);
