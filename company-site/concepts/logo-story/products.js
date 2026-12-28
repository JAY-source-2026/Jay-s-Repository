import * as T from '../../assets/js/vendor/three.module.min.js';
import {openingJacket,jacketProfile} from '../../assets/js/installation-jacket.js?v=20261109r1';
import {texture,random,material,mesh,GROUND} from './common.js?v=20261111s3';
export function createProducts(scene){
  const zincTexture=texture(1024,(c,s)=>{const r=random();c.fillStyle='#b7c0c6';c.fillRect(0,0,s,s);for(let i=0;i<130000;i++){const v=Math.floor(135+r()*90);c.fillStyle=`rgba(${v},${v+3},${Math.min(255,v+7)},${.08+r()*.2})`;c.fillRect(r()*s,r()*s,1+r()*3,1+r()*3);}c.globalAlpha=.08;for(let i=0;i<1800;i++){c.fillStyle=i%2?'#eff5fa':'#677580';c.fillRect(0,r()*s,s,r()*.45+.2);}},3);
  const coreTexture=texture(512,(c,s)=>{const r=random(73);c.fillStyle='#34393b';c.fillRect(0,0,s,s);for(let i=0;i<42000;i++){const v=25+r()*45;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(r()*s,r()*s,r()*3+.5,r()+.5);}},2);
  zincTexture.anisotropy=8;coreTexture.anisotropy=8;
  const metal=new T.MeshPhysicalMaterial({color:'#edf1f4',map:zincTexture,metalness:.94,roughness:.26,bumpMap:zincTexture,bumpScale:.0007,envMapIntensity:1.65,clearcoat:.15,clearcoatRoughness:.24,side:T.DoubleSide});
  const core=new T.MeshStandardMaterial({color:'#676b70',map:coreTexture,bumpMap:coreTexture,bumpScale:.0011,roughness:.98});
  const materials={zinc:metal,jacketZinc:metal,bandCore:core,steel:material('#d6dfe2',.22,.94),jacketFastener:material('#9f814a',.26,.85)};
  const scale=8.7,profile=jacketProfile(267);
  const radius=(.1335+.0003+profile.layer*profile.layers+profile.shell)*scale;
  const jacket=new T.Group();jacket.rotation.order='YXZ';scene.add(jacket);
  const product=openingJacket({T,parent:jacket,radius:.1335,profile,face:1,x:0,surface:0,start:0,end:6,fixStart:100,fixEnd:110,materials,owned:new Set()});
  product.update(6);product.object.rotation.set(0,0,0);product.object.position.set(0,0,-profile.depth*scale/2);product.object.scale.setScalar(scale);
  // The technical model deliberately has no UVs. Add sample-only material
  // coordinates so zinc grain and the dark core can resolve at close range.
  product.object.traverse(o=>{if(!o.isMesh||o.geometry.attributes.uv)return;
    const geo=o.geometry,p=geo.attributes.position,n=geo.attributes.normal,uv=new Float32Array(p.count*2);
    for(let i=0;i<p.count;i++){
      const face=Math.abs(n.getZ(i))>.7;
      uv[i*2]=face?p.getX(i)/(.1335*2)+.5:Math.atan2(p.getY(i),p.getX(i))/(2*Math.PI)+.5;
      uv[i*2+1]=face?p.getY(i)/(.1335*2)+.5:p.getZ(i)/profile.depth;
    }
    geo.setAttribute('uv',new T.BufferAttribute(uv,2));
  });
  product.object.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  // A closed, unmounted product rolls; loose mounting brackets and screws stay absent.
  product.object.traverse(o=>{if(['jacket-L-bracket','jacket-support-screw'].includes(o.userData.component))o.visible=false;});

  const boardTex=texture(1024,(c,s)=>{const r=random(5);c.fillStyle='#f0f0e9';c.fillRect(0,0,s,s);for(let i=0;i<90000;i++){const v=Math.floor(188+r()*62);c.strokeStyle=`rgba(${v},${v},${v-4},.24)`;c.lineWidth=.5;c.beginPath();const x=r()*s,y=r()*s;c.moveTo(x,y);c.lineTo(x+r()*5,y+r()*2);c.stroke();}},1);boardTex.anisotropy=8;
  const boardMat=new T.MeshStandardMaterial({color:'#e4e7df',map:boardTex,roughness:.8,bumpMap:boardTex,bumpScale:.003});
  const edgeMat=new T.MeshStandardMaterial({color:'#c7c8bb',map:boardTex,roughness:.94,bumpMap:boardTex,bumpScale:.009});
  const board=new T.Group();scene.add(board);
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
  const contact=new T.Mesh(new T.PlaneGeometry(3.8,2.1),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.8}));contact.rotation.x=-Math.PI/2;contact.position.y=GROUND+.012;scene.add(contact);
  const boardContact=new T.Mesh(new T.PlaneGeometry(5.4,2),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.48}));boardContact.rotation.set(-Math.PI/2,0,-.37);boardContact.position.set(3.65,GROUND+.008,-1.1);boardContact.userData.boardContact=true;scene.add(boardContact);

  const jacketMaterials=[...new Set([...Object.values(materials)])];
  const boardMaterials=[boardMat,edgeMat,labelMat];
  const materialTargets=jacketMaterials.map(m=>({m,color:m.color.clone(),roughness:m.roughness,metalness:m.metalness}));
  const formed=[],fittings=[];
  jacket.traverse(o=>{
    if(['jacket-intumescent-layer','jacket-folded-shell','jacket-folded-lips'].includes(o.userData.component)){
      const target=o.geometry.attributes.position.array.slice(),round=target.slice();
      const mid=.1335+.0003+profile.layer*profile.layers/2,half=profile.layer*profile.layers/2;
      for(let i=0;i<target.length;i+=3){
        const angle=Math.atan2(target[i+1],target[i]),r=Math.hypot(target[i],target[i+1]);
        const section=Math.atan2((target[i+2]-profile.depth/2)/(profile.depth/2),(r-mid)/half);
        const startR=(1.13+.245*Math.cos(section))/scale;
        round[i]=Math.cos(angle)*startR;round[i+1]=Math.sin(angle)*startR;round[i+2]=profile.depth/2+.245*Math.sin(section)/scale;
      }
      formed.push({geo:o.geometry,target,round});
    }
    if(['jacket-perforated-overlap','jacket-hook','jacket-threaded-stud'].includes(o.userData.component))fittings.push(o);
  });
  let previousMorph=-1;
  function morphShape(p){
    if(p===previousMorph)return;previousMorph=p;
    for(const {geo,target,round} of formed){const pos=geo.attributes.position;for(let i=0;i<target.length;i++)pos.array[i]=round[i]+(target[i]-round[i])*p;pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();}
    for(const {m,color,roughness,metalness}of materialTargets){m.color.copy(new T.Color('#2d5682')).lerp(color,p);m.roughness=.18+(roughness-.18)*p;m.metalness=.65+(metalness-.65)*p;}
    for(const o of fittings)o.visible=p>.64;
  }
  return {jacket,board,contact,boardContact,radius,jacketMaterials,boardMaterials,metal,core,morphShape};
}
