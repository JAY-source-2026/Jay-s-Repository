import {chromium} from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
process.env.PLAYWRIGHT_BROWSERS_PATH='/tmp/doenc-browser/browsers';
const browser=await chromium.launch({headless:true,executablePath:'/tmp/doenc-browser/browsers/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--disable-dev-shm-usage']});
let raster;
try{const page=await browser.newPage();await page.goto('http://127.0.0.1:8000/assets/images/doenc_mark.png');raster=await page.evaluate(async()=>{const im=new Image();im.src='/assets/images/doenc_mark.png';await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const ctx=c.getContext('2d');ctx.drawImage(im,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;return{width:c.width,height:c.height,alpha:Array.from({length:c.width*c.height},(_,i)=>d[i*4+3])};});}finally{await browser.close();}
const {width:w,height:h,alpha}=raster,segments=[];
const sample=(x,y)=>x<0||y<0||x>=w||y>=h?0:alpha[y*w+x];
const key=p=>p.map(v=>Math.round(v*1e5)).join(',');
for(let y=-1;y<h;y++)for(let x=-1;x<w;x++){
 const corners=[[x+.5,y+.5],[x+1.5,y+.5],[x+1.5,y+1.5],[x+.5,y+1.5]],v=[sample(x,y),sample(x+1,y),sample(x+1,y+1),sample(x,y+1)],cross=[];
 for(let e=0;e<4;e++){const n=(e+1)%4;if((v[e]>=127.5)!==(v[n]>=127.5)){const t=(127.5-v[e])/(v[n]-v[e]);cross.push({e,p:[corners[e][0]+(corners[n][0]-corners[e][0])*t,corners[e][1]+(corners[n][1]-corners[e][1])*t]});}}
 if(cross.length===2)segments.push([cross[0].p,cross[1].p]);
 if(cross.length===4){const pairs=((v[0]>=127.5)===(v.reduce((a,b)=>a+b)/4>=127.5))?[[0,1],[2,3]]:[[0,3],[1,2]];for(const [a,b]of pairs)segments.push([cross[a].p,cross[b].p]);}
}
const adjacency=new Map();segments.forEach((s,i)=>s.forEach((p,k)=>{const id=key(p);if(!adjacency.has(id))adjacency.set(id,[]);adjacency.get(id).push({i,k});}));
const used=new Set(),loops=[];
for(let i=0;i<segments.length;i++){if(used.has(i))continue;const path=[segments[i][0]],first=key(path[0]);let current=i,side=1;for(let step=0;step<segments.length;step++){used.add(current);const p=segments[current][side];if(key(p)===first)break;path.push(p);const next=adjacency.get(key(p)).find(e=>!used.has(e.i));if(!next)break;current=next.i;side=1-next.k;}if(path.length>10)loops.push(path);}
const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1];},0)/2);
const bounds=p=>({left:Math.min(...p.map(p=>p[0])),top:Math.min(...p.map(p=>p[1])),right:Math.max(...p.map(p=>p[0])),bottom:Math.max(...p.map(p=>p[1]))});
const chosen=loops.filter(p=>area(p)>100).sort((a,b)=>area(b)-area(a));
const outer=chosen[0],dot=chosen.find(p=>bounds(p).left>250),hole=chosen.find(p=>p!==outer&&p!==dot);
const centroid=p=>{const b=bounds(p);return[(b.left+b.right)/2,(b.top+b.bottom)/2];};
const result={source:'../../assets/images/doenc_mark.png',width:w,height:h,threshold:127.5,method:'Subpixel alpha-isocontour (marching squares), no hand-drawn outline or fitted ellipse.',origin:[155,113],scale:.018,outer,hole,dot,holeCenter:centroid(hole),dotCenter:centroid(dot),bounds:{outer:bounds(outer),hole:bounds(hole),dot:bounds(dot)}};
await fs.writeFile('company-site/concepts/logo-story/assets/logo-contours.json',JSON.stringify(result));
await fs.writeFile('company-site/concepts/logo-story/review/logo-raster.json',JSON.stringify(raster));
console.log(JSON.stringify({width:w,height:h,counts:chosen.map(p=>({points:p.length,area:area(p),bounds:bounds(p)})),centers:[result.holeCenter,result.dotCenter]}));

// Remove raster stair steps at subpixel scale; preserve the measured proportions.
function smoothContour(p){
 const lengths=p.map((a,i)=>Math.hypot(a[0]-p[(i+1)%p.length][0],a[1]-p[(i+1)%p.length][1]));
 const total=lengths.reduce((a,b)=>a+b,0),n=Math.ceil(total/.5),step=total/n,samples=[];let edge=0,base=0;
 for(let i=0;i<n;i++){const s=i*step;while(base+lengths[edge]<s){base+=lengths[edge++];}const a=p[edge],b=p[(edge+1)%p.length],t=(s-base)/lengths[edge];samples.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}
 const sigma=1.2,radius=Math.ceil(sigma*3/step);
 return samples.map((_,i)=>{let x=0,y=0,w=0;for(let k=-radius;k<=radius;k++){const g=Math.exp(-.5*(k*step/sigma)**2),q=samples[(i+k+n)%n];x+=q[0]*g;y+=q[1]*g;w+=g;}return[x/w,y/w];});
}
result.smooth={outer:smoothContour(outer),hole:smoothContour(hole),dot:smoothContour(dot)};
result.smoothing='Gaussian contour smoothing, sigma 1.2 source pixels, uniform 0.5-pixel arc-length samples, to remove raster stair steps.';
await fs.writeFile('company-site/concepts/logo-story/assets/logo-contours.json',JSON.stringify(result));
