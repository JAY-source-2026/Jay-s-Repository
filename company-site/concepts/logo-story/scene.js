import * as T from '../../assets/js/vendor/three.module.min.js';
import {HDRLoader} from './assets/HDRLoader.js';
import {createProducts} from './products.js?v=20261111s3';
import {createFire} from './fire.js?v=20261111s3';
import {createLogo,createSeed} from './logo.js?v=20261111s3';
import {GROUND,phase,mix,texture,material,mesh} from './common.js?v=20261111s3';

function wordmark(){
  const c=document.createElement('canvas');c.width=1536;c.height=420;
  const ctx=c.getContext('2d');ctx.fillStyle='#f0f5fb';ctx.font='750 236px Pretendard';ctx.textAlign='center';ctx.fillText('DOENC',768,252);
  ctx.fillStyle='#9cb7cd';ctx.font='400 40px Pretendard';ctx.fillText('주식회사 디오이엔씨',768,345);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(6.4,1.75),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}));
}
function setOpacity(object,alpha){
  object.visible=alpha>.001;
  object.traverse(o=>{if(o.material){for(const m of Array.isArray(o.material)?o.material:[o.material]){
    if(m.userData.baseTransparent===undefined){m.userData.baseTransparent=m.transparent;m.userData.baseDepthWrite=m.depthWrite;}
    m.transparent=alpha<.999||m.userData.baseTransparent;m.opacity=alpha;m.depthWrite=alpha>.95&&m.userData.baseDepthWrite;
  }}});
}

export async function createScene(stage,onLost){
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(2,Math.max(1.6,devicePixelRatio)));renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();onLost();});
  const scene=new T.Scene();scene.background=new T.Color('#060e17');scene.fog=new T.Fog('#060e17',19,48);
  const camera=new T.PerspectiveCamera(34,1,.1,120);
  const hdr=await new HDRLoader().loadAsync(new URL('./assets/studio_small_09_2k.hdr',import.meta.url).href);
  const pmrem=new T.PMREMGenerator(renderer),env=pmrem.fromEquirectangular(hdr);scene.environment=env.texture;scene.environmentIntensity=.75;scene.environmentRotation.y=.7;hdr.dispose();pmrem.dispose();
  const ambient=new T.HemisphereLight(0xc6dfff,0x0b1320,.7);scene.add(ambient);
  const key=new T.DirectionalLight(0xe8f1ff,3);key.position.set(-5,8,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-10,right:10,top:8,bottom:-8,near:.5,far:35});key.shadow.bias=-.0002;key.shadow.normalBias=.02;key.shadow.radius=4;scene.add(key);
  const rim=new T.DirectionalLight(0x84baff,3);rim.position.set(6,4,-4);scene.add(rim);
  const soft=new T.DirectionalLight(0xffffff,1.4);soft.position.set(1,6,5);scene.add(soft);
  const floorMat=new T.MeshStandardMaterial({color:'#070d14',roughness:.48,metalness:.12,envMap:env.texture,envMapIntensity:.035});
  const floor=mesh(new T.PlaneGeometry(140,140),floorMat,scene);floor.rotation.x=-Math.PI/2;floor.position.y=GROUND;floor.castShadow=false;

  const blue=new T.MeshPhysicalMaterial({color:'#2d5682',metalness:.64,roughness:.23,clearcoat:.75,clearcoatRoughness:.15,envMapIntensity:1.3});
  const edge=new T.MeshPhysicalMaterial({color:'#173c65',metalness:.76,roughness:.2,clearcoat:.6,envMapIntensity:1.1});
  const logo=await createLogo(scene,blue,edge),dRoot=logo.root;
  const words=wordmark();scene.add(words);
  const seedMaker=createSeed(new T.MeshPhysicalMaterial({color:'#2d5682',metalness:.64,roughness:.17,clearcoat:.85,envMapIntensity:1.5}),logo.seedContour);
  const born=seedMaker.seed;scene.add(born);
  const fire=createFire(scene);
  const products=createProducts(scene);
  const {jacket,board,contact,boardContact,radius}=products;
  const shadowTex=texture(256,(c,s)=>{const g=c.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(0,0,0,.7)');g.addColorStop(.35,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,s,s);});
  const dShadow=new T.Mesh(new T.PlaneGeometry(6,2.8),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.8}));dShadow.rotation.x=-Math.PI/2;dShadow.position.set(-.7,GROUND+.012,0);scene.add(dShadow);
  let mobile=false,lastState={};
  const fireCam=new T.Vector3(),logoCam=new T.Vector3(),endCam=new T.Vector3();
  const fireTarget=new T.Vector3(),logoTarget=new T.Vector3(),endTarget=new T.Vector3();
  function resize(w,h){mobile=w<=760;renderer.setPixelRatio(Math.min(2,Math.max(1.6,devicePixelRatio),Math.sqrt(4800000/(w*h))));renderer.setSize(w,h);camera.aspect=w/h;camera.fov=mobile?38:34;camera.updateProjectionMatrix();}
  function render(t){
    const enter=phase(t,2.4,4.35),press=phase(t,4.35,5.35),stand=phase(t,6.45,8.05);
    const shake=phase(t,8.05,8.3)*(1-phase(t,9.6,10.1));
    const angle=mix(logo.pressAngle,0,stand)+Math.sin((t-8.1)*19)*.09*shake;
    const grounded=logo.floorCenter(angle);
    dRoot.position.set(mix(-8,logo.pressX,enter),mix(3.9,grounded,press),.1);
    dRoot.rotation.set(0,0,angle);dRoot.scale.set(1,1-.045*Math.sin(t*25)*shake,1);
    const settle=phase(t,11.45,13.2),brandScale=mobile?.52:.7;
    const logoX=mobile?-.55:-3.0,logoY=mobile?.9:.23;
    dRoot.position.x=mix(dRoot.position.x,logoX,settle);dRoot.position.y=mix(dRoot.position.y,logoY,settle);
    const dScale=mix(1,brandScale,settle);dRoot.scale.multiplyScalar(dScale);
    dRoot.rotation.y=0;
    const spit=phase(t,10.15,11.55);
    dRoot.scale.x*=1-.07*Math.sin(spit*Math.PI);dRoot.scale.y*=1+.045*Math.sin(spit*Math.PI);
    logo.update(t,spit);
    const dotX=dRoot.position.x+logo.dotCenter.x*dScale;
    const dotY=dRoot.position.y+logo.dotCenter.y*dScale;
    const logoFade=1-phase(t,16.8,18.9);
    setOpacity(dRoot,logoFade);dRoot.visible=t>=2.4&&logoFade>.001;
    words.position.set(mobile?0:1.7,mobile?-.85:.21,.05);words.scale.setScalar(mobile?.92:1);
    words.material.opacity=phase(t,11.8,13.3)*logoFade;words.visible=words.material.opacity>.001;
    dShadow.position.x=dRoot.position.x;dShadow.scale.setScalar(dScale);dShadow.material.opacity=.72*enter*logoFade;
    dShadow.visible=dRoot.visible;

    const extraction=phase(t,14.85,17.05),growth=phase(t,17.05,19.85),morph=phase(t,18.3,20.15);
    const seedStart=logo.dotRX*logo.cutScale*brandScale/1.375;
    const childScale=mix(seedStart,.6,extraction)+growth*.4;
    const opening=phase(t,17.05,18.3),ovalRatio=mix(logo.dotRY/logo.dotRX,1,phase(t,15.4,17.5));
    seedMaker.update(opening);
    const startX=mobile?-.8:-1.4,endX=mobile?1.0:3.3;
    const heading=-.34,travel=phase(t,20.3,26.1),distance=mix(startX,endX,travel);
    let childX=mix(dotX,distance*Math.cos(heading),extraction);
    let childY=mix(dotY,GROUND+radius*childScale*ovalRatio,extraction)+Math.sin(extraction*Math.PI)*.95;
    let childZ=mix(dRoot.position.z,1.15-distance*Math.sin(heading),extraction)+Math.sin(extraction*Math.PI)*.45;
    if(t>=17.05)childY=GROUND+radius*childScale*ovalRatio;
    born.position.set(childX,childY,childZ);born.rotation.set(0,heading*phase(t,15.8,17.8),(.24-(distance-startX)/radius)*phase(t,15.8,17.8),'YXZ');
    born.scale.set(childScale,childScale*ovalRatio,childScale*mix(.38*brandScale/(.4*seedStart),1,phase(t,15.8,18.3)));
    born.material.color.lerpColors(new T.Color('#2d5682'),new T.Color('#dae7ef'),morph);born.material.metalness=mix(.64,.95,morph);born.material.roughness=mix(.17,.24,morph);
    born.material.transparent=true;born.material.opacity=1;born.material.depthWrite=true;born.visible=t>=14.85&&t<18.3;
    products.morphShape(morph);
    jacket.position.copy(born.position);jacket.rotation.copy(born.rotation);jacket.scale.setScalar(childScale);setOpacity(jacket,1);jacket.visible=t>=18.3;
    contact.position.set(childX,GROUND+.014,childZ);contact.scale.setScalar(childScale);contact.material.opacity=.8*phase(t,16.5,17.4);contact.visible=t>=16.5;
    const boardIn=phase(t,21.5,24.7);board.position.set(mobile?1.1:3.65,GROUND+2.31+.3*(1-boardIn),-1.4);board.rotation.set(-.12,-.37,0);setOpacity(board,boardIn);
    boardContact.position.x=board.position.x;boardContact.material.opacity=.48*boardIn;boardContact.visible=boardIn>.001;

    const brandCamera=phase(t,10.3,13.2),productCamera=phase(t,17.5,26.1);
    fireCam.set(mobile?2.2:3.2,mobile?2.6:2.8,mobile?17.8:14.8);
    logoCam.set(0,mobile?.3:.2,mobile?20.8:16.7);
    endCam.set(mobile?4.9:4.7,mobile?4.8:3.2,mobile?20.0:13.4);
    fireTarget.set(-.2,.2,0);logoTarget.set(0,mobile?.3:.2,0);endTarget.set(mobile?.4:.3,mobile?3.1:-.05,0);
    camera.position.copy(fireCam).lerp(logoCam,brandCamera).lerp(endCam,productCamera);
    const target=fireTarget.clone().lerp(logoTarget,brandCamera).lerp(endTarget,productCamera);
    const impact=Math.sin((t-5.22)*45)*Math.exp(-Math.max(0,t-5.22)*9)*.04;
    if(t>=5.22&&t<5.8)camera.position.y+=impact;
    camera.lookAt(target);
    key.intensity=mix(2.0,3.3,phase(t,19,25));rim.intensity=mix(2.3,3.7,phase(t,19,25));scene.environmentIntensity=mix(.62,1.05,phase(t,18,24));
    const underSide=GROUND+Math.max(0,dRoot.position.y-grounded);
    const flamePower=fire.update(t,camera,{pressing:t>=4.35,underSide,left:dRoot.position.x+logo.footLeft,right:dRoot.position.x+logo.footRight});
    renderer.render(scene,camera);
    lastState={time:t,mobile,fire:flamePower,dVisible:dRoot.visible,dPosition:dRoot.position.toArray(),dAngle:angle,press,stand,shake,spit,logo:words.material.opacity,smallO:born.visible,morph,jacket:jacket.visible,board:board.visible,boardIn,travel,childScale,position:jacket.position.toArray(),angle:jacket.rotation.z,radius,opening,fireCompression:fire.getState(),quality:{pixelRatio:renderer.getPixelRatio(),width:renderer.domElement.width,height:renderer.domElement.height,shadow:2048,hdr:'2k'}};
    return lastState;
  }
  return {renderer,resize,render,getState:()=>({...lastState,logoCut:logo.probe(),seedCenterFilled:seedMaker.centerFilled()})};
}
