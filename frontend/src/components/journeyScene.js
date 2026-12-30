import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Original procedural sculpture. No remote models, photos, or texture requests.
export function mountScene(host){
  let renderer;
  try {renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});}
  catch {host.dataset.renderer='fallback';return()=>{};}
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,70);
  camera.position.set(0,0,8.7);
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));
  renderer.setClearAlpha(0);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.08;
  host.appendChild(renderer.domElement);
  host.dataset.renderer='webgl';
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
  const env=pmrem.fromScene(room,.045);scene.environment=env.texture;scene.environmentIntensity=.88;
  room.dispose();pmrem.dispose();
  const root=new T.Group(),core=new T.Group();scene.add(root);root.add(core);
  function mesh(geometry,material,position=[0,0,0],parent=root){const m=new T.Mesh(geometry,material);m.position.set(...position);parent.add(m);return m;}
  const mint=new T.Color('#39ffd5'),violet=new T.Color('#a257ff'),blue=new T.Color('#5268ff');
  const knotGeometry=new T.TorusKnotGeometry(1.36,.43,240,32,2,3);
  const points=knotGeometry.attributes.position,colors=new Float32Array(points.count*3),color=new T.Color();
  for(let i=0;i<points.count;i++){
    const x=points.getX(i),y=points.getY(i),z=points.getZ(i);
    const t=T.MathUtils.clamp((y+2.05)/4.1,0,1);
    const wave=T.MathUtils.clamp((x+z)*.12+.5,0,1);
    color.copy(violet).lerp(blue,wave*.22).lerp(mint,Math.pow(t,1.25));
    colors[i*3]=color.r;colors[i*3+1]=color.g;colors[i*3+2]=color.b;
  }
  knotGeometry.setAttribute('color',new T.BufferAttribute(colors,3));
  const knot=mesh(knotGeometry,new T.MeshStandardMaterial({vertexColors:true,metalness:.58,roughness:.22,emissive:0x251039,emissiveIntensity:.15}),[0,0,0],core);
  knot.rotation.set(.2,.35,-.4);
  const ringMaterial=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false});
  const orbit=new T.Group();root.add(orbit);
  const o1=mesh(new T.TorusGeometry(2.30,.014,8,150),ringMaterial(0x50ffd2,.7),[0,0,-.05],orbit);
  o1.rotation.set(1.13,.4,-.25);
  const o2=mesh(new T.TorusGeometry(2.22,.012,8,150),ringMaterial(0xa17bff,.62),[0,0,-.30],orbit);
  o2.rotation.set(.45,1.05,.25);
  const o3=mesh(new T.TorusGeometry(2.57,.008,8,150),ringMaterial(0x9b8af5,.25),[0,0,-.6],orbit);
  o3.rotation.set(.2,.3,.1);
  const satelliteMaterial=new T.MeshStandardMaterial({color:0xc4fff3,metalness:.82,roughness:.16,emissive:0x098b74,emissiveIntensity:.35});
  const sat=mesh(new T.IcosahedronGeometry(.17,1),satelliteMaterial,[2.2,.13,.4],orbit);
  const chip=mesh(new T.OctahedronGeometry(.22),new T.MeshStandardMaterial({color:0xaa6dff,metalness:.64,roughness:.18,emissive:0x4a136e,emissiveIntensity:.26}),[-1.85,1.45,.05],root);
  const starPositions=[];
  for(let i=0;i<85;i++){
    const a=i*2.399963, r=2.1+((i*37)%101)/101*1.65;
    starPositions.push(Math.cos(a)*r,Math.sin(a)*r,((i*7)%17)/17*2-1.7);
  }
  const starGeometry=new T.BufferGeometry();starGeometry.setAttribute('position',new T.Float32BufferAttribute(starPositions,3));
  const stars=new T.Points(starGeometry,new T.PointsMaterial({color:0x99ebe1,size:.026,transparent:true,opacity:.64,depthWrite:false}));
  root.add(stars);
  scene.add(new T.HemisphereLight(0xece6ff,0x101028,1.35));
  function light(c,i,x,y,z){const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l);}
  light(0xf4efff,2.3,2,5,5);light(0x9f46ff,2.7,-4,-1,2);light(0x35ffbf,3.5,3,1,-3);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let tx=0,ty=0,x=0,y=0,scroll=0,frame=0,visible=true,disposed=false;
  function pointer(e){if(reduced.matches)return;const r=host.getBoundingClientRect();tx=T.MathUtils.clamp((e.clientX-r.left-r.width/2)/Math.max(1,r.width*.7),-1,1);ty=T.MathUtils.clamp((e.clientY-r.top-r.height/2)/Math.max(1,r.height*.7),-1,1);}
  function reset(){tx=ty=0;}
  function onScroll(){const r=host.getBoundingClientRect();scroll=T.MathUtils.clamp(-r.top/Math.max(1,r.height),0,1);}
  function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w/h<.92?10.1:8.7;camera.updateProjectionMatrix();renderer.render(scene,camera);}
  const ro=new ResizeObserver(size);ro.observe(host);size();
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&!frame)frame=requestAnimationFrame(render);},{rootMargin:'40px'});io.observe(host);
  function render(now){
    frame=0;if(disposed||!visible)return;
    const t=reduced.matches?0:now*.001;
    x+=(tx-x)*.07;y+=(ty-y)*.07;
    if(reduced.matches)x=y=0;
    root.rotation.set(.10-y*.18,.16+x*.28+(reduced.matches?0:scroll*.55),-.08);
    core.rotation.set(.14+Math.sin(t*.42)*.12,t*.22,Math.sin(t*.29)*.12);
    core.position.y=Math.sin(t*.85)*.11;
    orbit.rotation.z=t*.085;
    sat.position.set(Math.cos(t*.65)*2.3,Math.sin(t*.65)*.86,Math.sin(t*.65)*1.15);
    chip.rotation.set(t*.43,t*.55,.3);chip.position.y=1.45+Math.sin(t)*.12;
    stars.rotation.z=-t*.014;
    renderer.render(scene,camera);host.dataset.pose=x.toFixed(2)+','+y.toFixed(2);
    if(!reduced.matches)frame=requestAnimationFrame(render);
  }
  function motionChange(){if(!frame)frame=requestAnimationFrame(render);}
  window.addEventListener('pointermove',pointer,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});document.addEventListener('pointerleave',reset);reduced.addEventListener('change',motionChange);
  frame=requestAnimationFrame(render);
  return()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();reduced.removeEventListener('change',motionChange);window.removeEventListener('pointermove',pointer);window.removeEventListener('scroll',onScroll);document.removeEventListener('pointerleave',reset);scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});env.dispose();renderer.dispose();renderer.domElement.remove();};
}
