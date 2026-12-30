// A single lightweight continuous film layer. The background artwork is a real
// local image; this canvas adds original animated tracer lines and scanner FX.
// No external assets, camera permissions or frame-sequence memory cost.
export function mountFilm(stage,track,canvas,paused=false){
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return()=>{};
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,dpr=1,raf=0,visible=true,dead=false,x=0,y=0,tx=0,ty=0,progress=0;
  const mot=()=>!paused&&!media.matches;
  const traces=Array.from({length:32},(_,i)=>({
    x:((i*47+13)%97)/97,y:((i*23+7)%91)/91,
    length:18+((i*17)%74),speed:.08+((i*13)%11)*.014,
    hue:i%5===0?'#ff4968':i%3===0?'#c7ff77':'#44e7ed'
  }));
  function resize(){
    w=stage.clientWidth;h=stage.clientHeight;dpr=Math.min(devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);request();
  }
  function scroll(){
    const rect=track.getBoundingClientRect(),range=Math.max(1,track.offsetHeight-stage.offsetHeight+stage.offsetHeight*.5);
    progress=Math.max(0,Math.min(1,(60-rect.top)/range));
    stage.dataset.progress=progress.toFixed(3);
    request();
  }
  function pointer(e){
    const rect=stage.getBoundingClientRect();
    tx=Math.max(-1,Math.min(1,(e.clientX-rect.left-rect.width/2)/(rect.width/2)));
    ty=Math.max(-1,Math.min(1,(e.clientY-rect.top-rect.height/2)/(rect.height/2)));
    request();
  }
  function reset(){tx=ty=0;request()}
  function request(){if(!raf&&!dead&&visible)raf=requestAnimationFrame(paint)}
  function paint(now){
    raf=0;if(dead||!visible||!w||!h)return;
    const time=mot()?now*.001:0,p=mot()?progress:0;
    if(mot()){x+=(tx-x)*.065;y+=(ty-y)*.065;}else{x=y=0;}
    stage.style.setProperty('--film-x',String(x*9));
    stage.style.setProperty('--film-y',String(y*6));
    stage.style.setProperty('--film-scroll',String(p));
    stage.dataset.motion=mot()?'running':'static';
    stage.dataset.pose=x.toFixed(2)+','+y.toFixed(2);
    ctx.clearRect(0,0,w,h);
    const mobile=w<720;
    const left=mobile?0:w*.43;
    ctx.save();ctx.beginPath();ctx.rect(left,0,w-left,h);ctx.clip();
    // Continuous scanning grade, subtly moving across the scene.
    const scan=(time*55)%(h+70)-25;
    ctx.globalAlpha=.13; const grad=ctx.createLinearGradient(0,scan-30,0,scan+15);
    grad.addColorStop(0,'transparent');grad.addColorStop(.8,'#8bfde8');grad.addColorStop(1,'transparent');
    ctx.fillStyle=grad;ctx.fillRect(left,scan-30,w-left,45);
    ctx.globalAlpha=1;
    for(const [i,t] of traces.entries()){
      const px=left+((t.x+time*t.speed*.12)%1)*(w-left);
      const py=((t.y-time*t.speed*.035+10)%1)*h;
      const alpha=.14+.18*(.5+.5*Math.sin(time*1.6+i));
      ctx.strokeStyle=t.hue;ctx.fillStyle=t.hue;ctx.globalAlpha=alpha;
      ctx.lineWidth=i%4===0?1.4:.65;ctx.beginPath();ctx.moveTo(px,py);
      ctx.lineTo(px+t.length*.4,py-9);ctx.lineTo(px+t.length,py-9);ctx.stroke();
      if(i%3===0)ctx.fillRect(px+t.length,py-10,3,2);
    }
    ctx.globalAlpha=.2;ctx.strokeStyle='#82ffff';ctx.lineWidth=.8;
    const grid=38;for(let i=0;i<7;i++){const py=h-(i*grid+(p*26));ctx.beginPath();ctx.moveTo(left,py);ctx.lineTo(w,py);ctx.stroke()}
    ctx.restore();
    if(mot())request();
  }
  const observer=new ResizeObserver(resize);observer.observe(stage);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else if(raf){cancelAnimationFrame(raf);raf=0}},{rootMargin:'60px'});intersection.observe(stage);
  window.addEventListener('scroll',scroll,{passive:true});stage.addEventListener('pointermove',pointer,{passive:true});stage.addEventListener('pointerleave',reset);media.addEventListener('change',request);
  resize();scroll();request();
  return()=>{dead=true;cancelAnimationFrame(raf);observer.disconnect();intersection.disconnect();window.removeEventListener('scroll',scroll);stage.removeEventListener('pointermove',pointer);stage.removeEventListener('pointerleave',reset);media.removeEventListener('change',request)};
}
