import {chromium} from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1366,height:768},deviceScaleFactor:.5,reducedMotion:'reduce'});
page.setDefaultTimeout(90000);
const errors=[],bad=[],layouts=[],samples=[];
page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().includes('127.0.0.1')&&r.status()>=400)bad.push(r.url());});
try {
 await page.goto('http://127.0.0.1:8000/concepts/material-motion/?v=20261111m2',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>window.materialFilm?.state().ready||window.materialFilm?.state().errors.length);assert.deepEqual(await page.evaluate(()=>materialFilm.state().errors),[]);console.log('ready');
 assert.equal((await page.evaluate(()=>materialFilm.state())).time,14);
 assert.equal((await page.evaluate(()=>materialFilm.state())).paused,true);
 for(const [width,height]of [[1440,900],[1366,650],[900,700],[390,844],[320,640]]){
  await page.setViewportSize({width,height});await page.evaluate(()=>materialFilm.seek(14));
  const layout=await page.evaluate(()=>{const rect=s=>{const b=document.querySelector(s).getBoundingClientRect();return{x:b.x,y:b.y,right:b.right,bottom:b.bottom,width:b.width,height:b.height};};return{width:innerWidth,height:innerHeight,overflow:document.documentElement.scrollWidth-innerWidth,heading:rect('h1'),footer:rect('.film-footer'),button:rect('#replay'),line:[...document.querySelectorAll('.line')].map(el=>({scroll:el.scrollWidth,width:el.clientWidth})),copyVisible:getComputedStyle(document.querySelector('.line-two')).opacity};});
  assert.equal(layout.overflow,0);assert(layout.heading.right<=width);assert.equal(layout.copyVisible,'1');assert(layout.line.every(x=>x.scroll<=x.width+1));layouts.push(layout);
  if([1366,390,320].includes(width))await page.screenshot({path:out+'final-'+width+'.png',timeout:90000});
  console.log('layout',width);
 }
 await page.setViewportSize({width:1366,height:768});
 for(const t of [0,1.2,3,5,8.3,14])samples.push(await page.evaluate(t=>materialFilm.seek(t),t));
 for(const s of samples){const d=Math.hypot(s.jacket.x-samples[0].jacket.x,s.jacket.z-samples[0].jacket.z);assert(Math.abs(d+(s.jacket.angle-samples[0].jacket.angle)*s.jacket.radius)<1e-8);assert.equal(s.jacket.y,samples[0].jacket.y);}
 await page.locator('#replay').click();await page.waitForFunction(()=>materialFilm.state().time>.15);await page.locator('#play').click();
 const paused=await page.evaluate(()=>materialFilm.state());assert(paused.paused);await page.waitForTimeout(200);assert.equal((await page.evaluate(()=>materialFilm.state())).time,paused.time);
 await page.locator('#seek').focus();await page.keyboard.press('End');assert.equal((await page.evaluate(()=>materialFilm.state())).time,14);
 await page.locator('#seek').focus();await page.keyboard.press('Home');assert.equal((await page.evaluate(()=>materialFilm.state())).time,0);
 await page.locator('#fullscreen').click();await page.waitForFunction(()=>!!document.fullscreenElement);await page.evaluate(()=>document.exitFullscreen());
 await page.evaluate(()=>materialFilm.seek(13.8));await page.locator('#play').click();await page.waitForFunction(()=>materialFilm.state().time===14);assert.equal((await page.evaluate(()=>materialFilm.state())).paused,true);
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
 await fs.writeFile(out+'checks.json',JSON.stringify({passed:true,errors,bad,layouts,samples,controls:{replay:true,pause:true,keyboardSeek:true,fullscreen:true,endStops:true,reducedMotion:true}},null,2));console.log('PASS');
}finally{await browser.close();}
