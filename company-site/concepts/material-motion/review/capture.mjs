import {chromium} from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
try {
 const page=await browser.newPage({viewport:{width:1366,height:768},deviceScaleFactor:1,reducedMotion:'reduce'});page.setDefaultTimeout(90000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/concepts/material-motion/?v=20261111m2',{waitUntil:'networkidle'});await page.waitForFunction(()=>materialFilm.state().ready);console.log('ready');
 for(const [width,height,name]of [[1366,768,'final-desktop'],[1366,650,'final-laptop'],[390,844,'final-mobile'],[320,640,'final-small-mobile']]){
  await page.setViewportSize({width,height});await page.evaluate(()=>materialFilm.seek(14));await page.screenshot({path:out+name+'.png',timeout:90000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);console.log(name);
 }
 await page.setViewportSize({width:1366,height:768});await page.evaluate(()=>materialFilm.seek(0));await page.screenshot({path:out+'opening-desktop.png',timeout:90000});console.log('opening');
 assert.deepEqual(errors,[]);await page.close();
 const fallback=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 await fallback.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:get.call(this,type,...args);};});
 await fallback.goto('http://127.0.0.1:8000/concepts/material-motion/?v=20261111m2',{waitUntil:'networkidle'});
 await fallback.waitForFunction(()=>document.querySelector('#film').classList.contains('fallback-mode'));
 assert(await fallback.locator('#fallback').isVisible());assert(await fallback.locator('h1').isVisible());assert(await fallback.locator('#play').isDisabled());
 const checks=JSON.parse(await fs.readFile(out+'checks.json','utf8'));checks.finalRevision='20261111m2';checks.finalFraming=[1366,390,320];checks.webglFallback=true;checks.finalErrors=errors;await fs.writeFile(out+'checks.json',JSON.stringify(checks,null,2));console.log('FINAL PASS');
}finally{await browser.close();}
