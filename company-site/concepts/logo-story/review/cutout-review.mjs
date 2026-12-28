import {chromium} from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({executablePath:'/tmp/doenc-browser/browsers/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1200,height:760},deviceScaleFactor:1,reducedMotion:'reduce'});page.setDefaultTimeout(120000);
 const errors=[],bad=[],states=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('response',r=>{if(r.url().includes('127.0.0.1')&&r.status()>=400)bad.push(r.url());});
 await page.goto('http://127.0.0.1:8000/concepts/logo-story/?v=20261111s3',{waitUntil:'networkidle'});await page.waitForFunction(()=>logoStory.state().ready||logoStory.state().fallback);console.log('ready',await page.evaluate(()=>logoStory.state().errors));
 for(const [name,t]of [['solid-d',4.35],['pressure',4.88],['pressed',5.35],['d-cut',10.7],['exact-logo',13.7],['o-cut',15.5],['open-seed',17.7],['final-hq',32]]){
  const state=await page.evaluate(t=>logoStory.seek(t),t);states.push(state);await page.screenshot({path:out+name+'.png',timeout:120000});console.log(name,JSON.stringify(state.scene?.logoCut),JSON.stringify(state.scene?.fireCompression));
 }
 await fs.writeFile(out+'cutout-review.json',JSON.stringify({errors,bad,states},null,2));console.log('COMPLETE',JSON.stringify({errors,bad}));
}finally{await browser.close();}
