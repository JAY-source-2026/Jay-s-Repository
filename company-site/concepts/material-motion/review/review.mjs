import { chromium } from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const out='/workspaces/Jay-s-Repository/company-site/concepts/material-motion/review';
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:.75,reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
await page.goto('http://127.0.0.1:8000/concepts/material-motion/?v=20261111m2',{waitUntil:'networkidle'});
await page.waitForFunction(()=>window.materialFilm?.state().ready,{timeout:30000});
const states=[];
console.log('READY',await page.evaluate(()=>window.materialFilm.state()));
for(const t of [14,0,6]) {states.push(await page.evaluate(t=>window.materialFilm.seek(t),t));console.log('SEEK',t);await page.screenshot({path:out+'/desktop-'+t+'.png',timeout:60000});console.log('SHOT',t);}
await page.setViewportSize({width:390,height:844});
for(const t of [0,6,14]) {await page.evaluate(t=>window.materialFilm.seek(t),t);await page.screenshot({path:out+'/mobile-'+t+'.png'});}
await fs.writeFile(out+'/first-checks.json',JSON.stringify({errors,states},null,2));console.log(JSON.stringify({errors,states}));
await browser.close();
