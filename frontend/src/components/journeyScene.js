import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Real, lightweight, local WebGL geometry. No camera, tracking services, or remote assets.
export function mountScene(host, kind = 'job') {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch { host.dataset.renderer = 'fallback'; return () => {}; }
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, .2, 8.7);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearAlpha(0); renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
  host.appendChild(renderer.domElement); host.dataset.renderer = 'webgl';
  const root = new T.Group(); scene.add(root);
  const mat = (color, metalness=0.1, roughness=.35, emissive=0, intensity=0) => new T.MeshStandardMaterial({color,metalness,roughness,emissive,emissiveIntensity:intensity});
  const mesh = (g,m,p=[0,0,0],s=[1,1,1],parent=root) => {
    const o = new T.Mesh(g,m); o.position.set(...p); o.scale.set(...s); parent.add(o); return o;
  };
  const box=(w,h,d,r,m,p,parent=root)=>mesh(new RoundedBoxGeometry(w,h,d,4,r),m,p,[1,1,1],parent);
  const orb=(radius,m,p,s,parent=root)=>mesh(new T.SphereGeometry(radius,32,24),m,p,s,parent);
  const torus=(r,t,m,p,rot,parent=root)=>{ const o=mesh(new T.TorusGeometry(r,t,12,100),m,p,[1,1,1],parent);o.rotation.set(...rot);return o; };
  scene.add(new T.HemisphereLight(0xe0eeff,0x263044,3.3));
  const light = (color,i,x,y,z)=>{const l=new T.DirectionalLight(color,i);l.position.set(x,y,z);scene.add(l);};
  light(0xffffff,4.5,4,5,6); light(kind==='chat'?0x80e5d5:0xffa587,3,-5,1,2);light(0xc7e4ff,3,2,3,-5);
  const floaters=[];

    const rust=mat(0xaa4933,.25,.43), coral=mat(0xe99075,.13,.38), cream=mat(0xf7e5c8,.25,.33), plum=mat(0x653843,.22,.4), gold=mat(0xe9ae64,.62,.28);
    root.rotation.y=-.22;
    for(let i=0;i<4;i++){
      const g=new T.Group();g.position.set(-1.24+i*.78,-1.17+i*.58,(i%2)*.17);root.add(g);
      box(.88,.42,.84,.13,[plum,rust,coral,cream][i],[0,0,0],g);
      box(.78,.07,.74,.035,cream,[0,.24,0],g);
      floaters.push({group:g,y:g.position.y,phase:i*.75});
    }
    orb(.56,gold,[1.24,1.18,.28],[1,1,1]);
    torus(.80,.07,cream,[1.24,1.18,.28],[.8,.5,.12]);
    torus(1.8,.026,gold,[0,-.06,-.32],[.9,.17,-.4]);
    torus(1.65,.028,coral,[0,.05,-.6],[.12,.4,.2]);
    box(.55,.55,.25,.13,cream,[-1.6,1.02,.9]).rotation.z=.22;
    box(.28,.28,.16,.09,plum,[-1.58,1.02,1.07]).rotation.z=.22;
    orb(.12,coral,[-1.63,-.47,.2],[1,1,1]);orb(.10,gold,[.25,1.5,.12],[1,1,1]);
  
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let targetX=0,targetY=0,scroll=0,x=0,y=0,frame=0,visible=true,disposed=false;
  function pointer(e){
    if(reduced.matches) return;
    const r=host.getBoundingClientRect();
    targetX=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width*.75)));
    targetY=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height*.75)));
  }
  function onScroll(){const r=host.getBoundingClientRect(); scroll=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height))); }
  function reset(){targetX=0;targetY=0;}
  function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=w/h<.9?10.1:8.7;camera.updateProjectionMatrix();renderer.render(scene,camera);}
  const ro=new ResizeObserver(size);ro.observe(host);size();
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!frame)frame=requestAnimationFrame(render);},{rootMargin:'30px'});io.observe(host);
  window.addEventListener('pointermove',pointer,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});document.addEventListener('pointerleave',reset);
  function render(now){
    frame=0;if(disposed||!visible)return;
    const t=reduced.matches?0:now*.001;
    x+=(targetX-x)*.075;y+=(targetY-y)*.075;
    if(reduced.matches){x=0;y=0;}
    root.rotation.y=-.22+x*.16+scroll*.48;root.rotation.x=-y*.08+scroll*.10;
    for(const f of floaters)f.group.position.y=f.y+Math.sin(t*1.35+f.phase)*.07;
    renderer.render(scene,camera);
    host.dataset.pose=`${x.toFixed(2)},${y.toFixed(2)}`;
    frame=requestAnimationFrame(render);
  }
  frame=requestAnimationFrame(render);
  return ()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();window.removeEventListener('pointermove',pointer);window.removeEventListener('scroll',onScroll);document.removeEventListener('pointerleave',reset);scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});renderer.dispose();renderer.domElement.remove();};
}
