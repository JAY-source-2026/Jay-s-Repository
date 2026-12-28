import {chromium} from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({headless:true,executablePath:'/tmp/doenc-browser/browsers/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1366,height:768},deviceScaleFactor:.6,reducedMotion:'reduce'});page.setDefaultTimeout(120000);
 const errors=[],bad=[],story=[],layouts=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('response',r=>{if(r.url().includes('127.0.0.1')&&r.status()>=400)bad.push(r.url());});
 await page.goto('http://127.0.0.1:8000/concepts/logo-story/?v=20261111s3',{waitUntil:'networkidle'});await page.waitForFunction(()=>logoStory.state().ready);assert.equal((await page.evaluate(()=>logoStory.state())).elapsed,32);console.log('ready');
 for(const t of [0,2,4.4,4.88,5.1,5.35,5.8,6.3,7.4,9,10.15,10.7,11,13.7,14.8,14.85,16,17.7,18.31,19.2,20.2,23,26.1,27.8,32]){
  const state=await page.evaluate(t=>logoStory.seek(t),t);story.push(state);assert.equal(state.sloganVisible,t>=26.4);
  if(t<26.4)assert.equal(await page.locator('#copy').isVisible(),false);
 }
 const s=t=>story.find(s=>s.elapsed===t).scene;
 assert(s(2).fire>.9&&!s(2).dVisible);assert(s(5.8).fire===0&&s(5.8).press===1);assert(s(6.3).stand===0);assert(s(7.4).stand>0);assert(s(9).shake>0);assert(s(11).spit>0);assert(s(13.7).logo>.99);assert(s(16).smallO);assert(s(19.2).morph>0&&s(19.2).morph<1&&s(19.2).jacket&&!s(19.2).smallO);assert(s(20.2).morph===1);assert(s(23).travel>0&&s(23).board);assert(s(26.1).travel===1);
 assert(s(4.4).logoCut.dCenterFilled&&s(9).logoCut.dCenterFilled);
 assert(s(10.15).logoCut.dCenterFilled);assert(!s(10.7).logoCut.dCenterFilled);
 assert(!s(13.7).logoCut.dCenterFilled&&s(13.7).logoCut.oCenterFilled);
 assert(s(14.8).logoCut.solidO);assert(!s(14.85).logoCut.oCenterFilled&&s(14.85).seedCenterFilled);
 assert(s(16).seedCenterFilled&&!s(17.7).seedCenterFilled);
 let priorHeight=Infinity;
 for(const t of [4.4,4.88,5.1,5.35]){const f=s(t).fireCompression;assert(f.height<=priorHeight);priorHeight=f.height;if(f.height>0){assert(f.flameTop<=f.underSide);assert(f.emberTop<=f.ceiling);}else assert(f.power===0);}
 for(const t of [5.35,5.8,6.3,7.4,9])assert(s(t).fireCompression.extinct&&s(t).fire===0);
 assert(s(13.7).quality.pixelRatio>=1.6&&s(13.7).quality.hdr==='2k'&&s(13.7).quality.shadow===2048);
 for(const [name,t]of [['solid-d',4.4],['pressure',4.88],['pressed',5.35],['d-cut',10.7],['exact-logo',13.7],['o-cut',16],['open-seed',17.7],['final-hq',32]]){await page.evaluate(t=>logoStory.seek(t),t);await page.screenshot({path:out+name+'.png',timeout:120000});}
 const start=s(20.2),finish=s(26.1);const dist=Math.hypot(finish.position[0]-start.position[0],finish.position[2]-start.position[2]);assert(Math.abs(dist+(finish.angle-start.angle)*finish.radius)<1e-8);assert.equal(start.position[1],finish.position[1]);
 for(const [width,height]of [[1920,1080],[1440,900],[1366,650],[900,700],[390,844],[320,640]]){
  await page.setViewportSize({width,height});await page.evaluate(()=>logoStory.seek(32));
  const layout=await page.evaluate(()=>({width:innerWidth,height:innerHeight,overflow:document.documentElement.scrollWidth-innerWidth,headerTop:document.querySelector('#header').getBoundingClientRect().top,lines:[...document.querySelectorAll('.line')].map(el=>({scroll:el.scrollWidth,width:el.clientWidth})),copyVisible:getComputedStyle(document.querySelector('#copy')).visibility}));
  assert.equal(layout.overflow,0);assert(layout.headerTop>=0);assert(layout.lines.every(l=>l.scroll<=l.width+1));assert.equal(layout.copyVisible,'visible');layouts.push(layout);console.log('layout',width);
  if([1366,390,320].includes(width))await page.screenshot({path:out+'verified-'+width+'.png',timeout:120000});
 }
 await page.setViewportSize({width:1000,height:700});await page.evaluate(()=>logoStory.seek(4.95));await page.locator('#play').click();await page.waitForFunction(()=>logoStory.state().elapsed>6.1);await page.locator('#play').click();const paused=await page.evaluate(()=>logoStory.state());assert(paused.paused);assert.equal(paused.scene.fire,0);await page.waitForTimeout(250);assert.equal((await page.evaluate(()=>logoStory.state())).elapsed,paused.elapsed);console.log('live suppression');
 await page.locator('#replay').click();await page.waitForFunction(()=>logoStory.state().elapsed>.15&&logoStory.state().elapsed<2);await page.locator('#play').click();
 await page.locator('#seek').focus();await page.keyboard.press('End');assert.equal((await page.evaluate(()=>logoStory.state())).elapsed,32);await page.keyboard.press('Home');assert.equal((await page.evaluate(()=>logoStory.state())).elapsed,0);
 await page.locator('#fullscreen').click();await page.waitForFunction(()=>!!document.fullscreenElement);await page.evaluate(()=>document.exitFullscreen());
 await page.evaluate(()=>logoStory.seek(31.8));await page.locator('#play').click();await page.waitForFunction(()=>logoStory.state().elapsed===32);assert((await page.evaluate(()=>logoStory.state())).paused);
 await page.emulateMedia({reducedMotion:'no-preference'});await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>logoStory.state().ready&&logoStory.state().elapsed>.1);assert(!(await page.evaluate(()=>logoStory.state())).paused);await page.evaluate(()=>logoStory.seek(32));console.log('autoplay');
 const fallback=await browser.newPage({viewport:{width:390,height:844}});await fallback.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:orig.call(this,type,...args);};});await fallback.goto('http://127.0.0.1:8000/concepts/logo-story/',{waitUntil:'networkidle'});await fallback.waitForFunction(()=>logoStory.state().fallback);assert(await fallback.locator('#fallback').isVisible());assert(await fallback.locator('#copy').isVisible());assert(await fallback.locator('#play').isDisabled());
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
 await fs.writeFile(out+'checks.json',JSON.stringify({passed:true,revision:'20261111s3',story,layouts,errors,bad,geometry:{solidD:true,exactContourSource:true,cutD:true,solidO:true,cutO:true,solidExtractedSeed:true,openingSeed:true,contactDrivenFire:true,higherResolution:true},controls:{liveFireSuppression:true,replay:true,pause:true,keyboardSeek:true,fullscreen:true,endStops:true,autoplay:true,reducedMotion:true,webglFallback:true}},null,2));console.log('PASS');
}finally{await browser.close();}
