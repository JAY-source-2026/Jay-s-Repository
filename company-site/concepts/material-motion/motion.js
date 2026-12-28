import * as T from '../../assets/js/vendor/three.module.min.js';
import { openingJacket, jacketProfile } from '../../assets/js/installation-jacket.js?v=20261109r1';

const $ = s => document.querySelector(s);
const film = $('#film'), stage = $('#stage'), play = $('#play'), replay = $('#replay'), seek = $('#seek');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const DURATION = 14, GROUND = -1.8;
const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => { x = clamp(x); return x*x*(3-2*x); };
const smoother = x => { x = clamp(x); return x*x*x*(x*(x*6-15)+10); };
const phase = (t,a,b) => smoother((t-a)/(b-a));
const mix = (a,b,t) => a+(b-a)*t;
let renderer, scene, camera, jacket, board, contact, key, env, radius, mobile = false;
let elapsed = 0, paused = false, ready = false, last = 0, raf = 0, inView = true, manual = false;
const errors = [];

function texture(size, draw, repeat=1) {
  const canvas = document.createElement('canvas'); canvas.width=canvas.height=size;
  draw(canvas.getContext('2d'),size);
  const tex = new T.CanvasTexture(canvas); tex.colorSpace=T.SRGBColorSpace;
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);return tex;
}
// Deterministic micro-textures; no generated or substituted product photographs.
function random(seed=19){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
function material(color,roughness=.5,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness});}
function mesh(geometry,mat,parent){const m=new T.Mesh(geometry,mat);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}

function buildStudio(){
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setClearColor(0xecf0f2,0);
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);
  scene=new T.Scene();scene.background=new T.Color('#e8edef');scene.fog=new T.Fog(0xe8edef,22,65);
  camera=new T.PerspectiveCamera(34,1,.1,150);

  const room=new T.Scene();room.background=new T.Color('#85939f');
  const box=(w,h,x,y,z,color)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(...color),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m);};
  box(8,10,-2,3,8,[2.7,2.8,2.9]);box(4,10,-6,5,5,[5,5,5]);box(2,9,7,2,5,[3,3.4,3.7]);box(8,3,0,7,-3,[5,5,5]);box(1.5,10,-2,0,-7,[.18,.23,.3]);box(7,2,0,-5,4,[.4,.45,.5]);
  const pmrem=new T.PMREMGenerator(renderer);env=pmrem.fromScene(room,.025);scene.environment=env.texture;pmrem.dispose();
  room.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
  scene.add(new T.HemisphereLight(0xf4f8ff,0x8095a3,.85));
  key=new T.DirectionalLight(0xffffff,2.4);key.position.set(-3,9,7);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:.5,far:30});key.shadow.bias=-.00015;key.shadow.normalBias=.025;key.shadow.radius=4;scene.add(key);
  const fill=new T.DirectionalLight(0xddeaff,.6);fill.position.set(7,3,-4);scene.add(fill);
  const rim=new T.DirectionalLight(0xffffff,1.2);rim.position.set(-5,4,-5);scene.add(rim);
  const floor=mesh(new T.PlaneGeometry(300,300),new T.MeshBasicMaterial({color:'#e8edef',toneMapped:false}),scene);floor.rotation.x=-Math.PI/2;floor.position.y=GROUND;floor.castShadow=false;

  const zincTexture=texture(256,(c,s)=>{const r=random();c.fillStyle='#aab8bf';c.fillRect(0,0,s,s);for(let i=0;i<16000;i++){const v=Math.floor(135+r()*90);c.fillStyle=`rgba(${v},${v+3},${Math.min(255,v+7)},${.08+r()*.2})`;c.fillRect(r()*s,r()*s,1+r()*2,1+r()*2);}},3);
  const coreTexture=texture(256,(c,s)=>{const r=random(73);c.fillStyle='#23282b';c.fillRect(0,0,s,s);for(let i=0;i<13000;i++){const v=25+r()*45;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(r()*s,r()*s,r()*3+.5,r()+.5);}},2);
  const metal=new T.MeshPhysicalMaterial({color:'#d4dce0',metalness:.94,roughness:.24,bumpMap:zincTexture,bumpScale:.0004,envMapIntensity:1.15,clearcoat:.15,clearcoatRoughness:.24,side:T.DoubleSide});
  const core=new T.MeshStandardMaterial({color:'#101317',map:coreTexture,bumpMap:coreTexture,bumpScale:.0011,roughness:.98});
  const materials={zinc:metal,jacketZinc:metal,bandCore:core,steel:material('#d6dfe2',.22,.94),jacketFastener:material('#9f814a',.26,.85)};
  const scale=8.7,profile=jacketProfile(267);
  radius=(.1335+.0003+profile.layer*profile.layers+profile.shell)*scale;
  jacket=new T.Group();jacket.rotation.order='YXZ';scene.add(jacket);
  const product=openingJacket({T,parent:jacket,radius:.1335,profile,face:1,x:0,surface:0,start:0,end:6,fixStart:100,fixEnd:110,materials,owned:new Set()});
  product.update(6);product.object.rotation.set(0,0,0);product.object.position.set(0,0,-profile.depth*scale/2);product.object.scale.setScalar(scale);
  product.object.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  // A closed, unmounted product rolls; loose mounting brackets and screws stay absent.
  product.object.traverse(o=>{if(['jacket-L-bracket','jacket-support-screw'].includes(o.userData.component))o.visible=false;});

  const boardTex=texture(512,(c,s)=>{const r=random(5);c.fillStyle='#f0f0e9';c.fillRect(0,0,s,s);for(let i=0;i<24000;i++){const v=Math.floor(188+r()*62);c.strokeStyle=`rgba(${v},${v},${v-4},.24)`;c.lineWidth=.5;c.beginPath();const x=r()*s,y=r()*s;c.moveTo(x,y);c.lineTo(x+r()*5,y+r()*2);c.stroke();}},1);
  const boardMat=new T.MeshStandardMaterial({color:'#e4e7df',map:boardTex,roughness:.8,bumpMap:boardTex,bumpScale:.003});
  const edgeMat=new T.MeshStandardMaterial({color:'#c7c8bb',map:boardTex,roughness:.94,bumpMap:boardTex,bumpScale:.009});
  board=new T.Group();scene.add(board);
  const width=4.6,height=4.6,hole=1.14,gap=.018,depth=.083;
  for(const sign of [1,-1]){
    const shape=new T.Shape();shape.moveTo(-width/2,gap/2);shape.lineTo(-hole,gap/2);shape.absarc(0,0,hole,Math.PI,0,true);shape.lineTo(width/2,gap/2);shape.lineTo(width/2,height/2);shape.lineTo(-width/2,height/2);shape.closePath();
    const geo=new T.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2,curveSegments:64});
    const m=mesh(geo,[boardMat,edgeMat],board);if(sign<0)m.rotation.z=Math.PI;
  }
  // Small product identity, not a fabricated approval mark or certification label.
  const label=texture(512,(c,s)=>{c.clearRect(0,0,s,s);c.fillStyle='#77867f';c.font='500 26px Arial';c.fillText('DOENC  /  SFB-100F',40,70);c.fillStyle='#9ba49c';c.fillRect(40,92,310,1);c.font='16px Arial';c.fillText('FIRESTOP BOARD',40,121);});
  const labelMat=new T.MeshBasicMaterial({map:label,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const labelMesh=mesh(new T.PlaneGeometry(1.3,1.3),labelMat,board);labelMesh.position.set(-1.45,1.38,depth+.01);labelMesh.castShadow=false;

  const shadowTex=texture(256,(c,s)=>{const g=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(37,53,62,.45)');g.addColorStop(.3,'rgba(37,53,62,.19)');g.addColorStop(1,'rgba(37,53,62,0)');c.fillStyle=g;c.fillRect(0,0,s,s);});
  contact=new T.Mesh(new T.PlaneGeometry(3.8,2.1),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.8}));contact.rotation.x=-Math.PI/2;contact.position.y=GROUND+.012;scene.add(contact);
  const boardContact=new T.Mesh(new T.PlaneGeometry(5.4,2),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.48}));boardContact.rotation.set(-Math.PI/2,0,-.37);boardContact.position.set(3.65,GROUND+.008,-1.1);boardContact.userData.boardContact=true;scene.add(boardContact);
  resize();
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();fallback('3D 화면 연결이 끊어져 제품 이미지로 전환했습니다.');});
}

function resize(){
  const w=film.clientWidth,h=film.clientHeight;mobile=w<=760;
  if(renderer){renderer.setSize(w,h);camera.aspect=w/h;camera.fov=mobile?38:34;camera.updateProjectionMatrix();if(ready)renderFrame();}
}

function pose(t){
  const travel=phase(t,1.2,8.3),dolly=phase(t,.5,8.8);
  const startX=mobile?-2.5:-1.8,endX=mobile?1.0:3.3;
  const distance=mix(startX,endX,travel),heading=-.34;
  const x=distance*Math.cos(heading),z=1.15-distance*Math.sin(heading);
  jacket.position.set(x,GROUND+radius,z);
  // Translation and angular travel share the same easing: distance = radius × angle.
  jacket.rotation.set(0,heading,.24-(distance-startX)/radius,'YXZ');
  contact.position.x=x;contact.position.z=z;
  board.rotation.set(-.12,-.37,0);
  board.position.set(mobile?1.1:3.65,GROUND+2.31,-1.4);
  scene.children.find(o=>o.userData.boardContact).position.x=board.position.x;
  if(mobile){
    camera.position.set(mix(4,4.9,dolly),mix(4.0,4.8,dolly),mix(16.8,20.0,dolly));
    camera.lookAt(mix(.3,.4,dolly),mix(2.3,3.1,dolly),0);
  }else{
    camera.position.set(mix(.4,4.7,dolly),mix(1.9,3.2,dolly),mix(9.2,13.4,dolly));
    camera.lookAt(mix(.3,.3,dolly),mix(.0,-.05,dolly),0);
  }
  renderer.render(scene,camera);
}

function reveal(el,amount,dy=18){el.style.opacity=amount;el.style.transform=`translateY(${(1-amount)*dy}px)`;}
function captions(t){
  const first=phase(t,4.1,6.5),second=phase(t,5.0,7.7),detail=phase(t,7.3,9.6);
  reveal($('.eyebrow'),phase(t,3.9,5.4),8);
  for(const [el,p] of [[$('.line-one'),first],[$('.line-two'),second]]){reveal(el,smooth(p*3),24);el.style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`;}
  reveal($('.description'),detail,12);reveal($('.discover'),phase(t,8.1,10.2),10);
  $('.discover').tabIndex=t>=8.1?0:-1;$('.discover').style.visibility=t>=8.1?'visible':'hidden';
  $('.intro-caption').style.opacity=1-phase(t,2.7,4.0);
  $('.product-caption').style.opacity=phase(t,9,11);
  $('.wash').style.opacity=phase(t,3.5,8)*.8;
  const chapter=t<3.5?0:t<8.5?1:2;
  $('#chapterNumber').textContent=['01','02','03'][chapter];$('#chapterLabel').textContent=['소재의 디테일','기술의 움직임','안전이 되는 순간'][chapter];
  seek.value=t;seek.setAttribute('aria-valuetext',`${t.toFixed(1)}초 / ${DURATION}초`);
  $('#progress').style.transform=`scaleX(${t/DURATION})`;$('#time').textContent=`${String(Math.floor(t)).padStart(2,'0')} / 14`;
}

function renderFrame(){if(renderer&&!film.classList.contains('fallback-mode'))pose(elapsed);captions(elapsed);}
function controls(){
  play.classList.toggle('is-paused',paused);
  const label=elapsed>=DURATION?'다시 재생':paused?'재생':'일시정지';play.setAttribute('aria-label',label);play.title=label;
}
function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
function schedule(){if(ready&&!paused&&!document.hidden&&inView&&!raf&&!film.classList.contains('fallback-mode'))raf=requestAnimationFrame(tick);}
function tick(now){
  raf=0;if(paused||document.hidden||!inView){last=0;return;}
  if(last)elapsed=Math.min(DURATION,elapsed+Math.min((now-last)/1000,.1));last=now;
  renderFrame();
  if(elapsed>=DURATION){paused=true;controls();last=0;$('#status').textContent='애니메이션이 끝났습니다. 다시 재생할 수 있습니다.';}
  else schedule();
}
function setPaused(value){paused=value;controls();if(paused)stop();else schedule();}
function restart(){manual=true;elapsed=0;renderFrame();setPaused(false);$('#status').textContent='애니메이션을 처음부터 재생합니다.';}

play.addEventListener('click',()=>{manual=true;if(elapsed>=DURATION)restart();else setPaused(!paused);});
replay.addEventListener('click',restart);
seek.addEventListener('input',()=>{manual=true;setPaused(true);elapsed=Number(seek.value);renderFrame();controls();});
$('#fullscreen').addEventListener('click',async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else if(film.requestFullscreen)await film.requestFullscreen();else $('#status').textContent='이 브라우저에서는 현재 화면 크기로 재생합니다.';}catch{ $('#status').textContent='브라우저의 전체화면 기능을 사용할 수 없습니다.'; }
});
document.addEventListener('fullscreenchange',()=>{const label=document.fullscreenElement?'전체화면 종료':'전체화면 보기';$('#fullscreen').setAttribute('aria-label',label);$('#fullscreen').title=label;resize();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else schedule();});
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)schedule();else stop();},{threshold:.05}).observe(film);
new ResizeObserver(resize).observe(film);
reduced.addEventListener('change',()=>{if(reduced.matches){elapsed=DURATION;setPaused(true);renderFrame();}});

function fallback(message){
  stop();paused=true;elapsed=DURATION;film.classList.add('fallback-mode','loaded');$('#fallback').hidden=false;stage.style.display='none';captions(DURATION);play.disabled=replay.disabled=seek.disabled=true;
  $('#status').textContent=message;errors.push(message);
}

try{
  buildStudio();
  await document.fonts.ready;
  ready=true;play.disabled=replay.disabled=seek.disabled=false;
  elapsed=reduced.matches?DURATION:0;paused=reduced.matches;controls();renderFrame();film.classList.add('loaded');
  $('#status').textContent=reduced.matches?'동작 줄이기 설정에 따라 완성 화면을 표시합니다. 재생 버튼으로 애니메이션을 볼 수 있습니다.':'보드와 내화자켓 제품 애니메이션을 재생합니다.';
  schedule();
}catch(error){console.error(error);fallback('3D를 사용할 수 없어 제품 이미지와 문구를 표시합니다.');}

window.materialFilm={
  seek(t){elapsed=Math.max(0,Math.min(DURATION,t));setPaused(true);renderFrame();return this.state();},
  play(){manual=true;setPaused(false);},
  state(){return{ready,time:elapsed,paused,mobile,reduced:reduced.matches,manual,duration:DURATION,errors:[...errors],jacket: jacket?{x:jacket.position.x,y:jacket.position.y,z:jacket.position.z,angle:jacket.rotation.z,radius}:null,canvas:renderer?{width:renderer.domElement.width,height:renderer.domElement.height}:null};}
};
