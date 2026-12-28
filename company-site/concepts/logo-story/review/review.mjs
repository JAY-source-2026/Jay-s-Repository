import {chromium} from '/tmp/doenc-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const out=new URL('./',import.meta.url).pathname;
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
try {
const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:.75,reducedMotion:'reduce'});page.setDefaultTimeout(90000);
const errors=[],bad=[],states=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('response',r=>{if(r.url().includes('127.0.0.1')&&r.status()>=400)bad.push(r.url());});
await page.goto('http://127.0.0.1:8000/concepts/logo-story/?v=20261111s3',{waitUntil:'networkidle'});await page.waitForFunction(()=>logoStory.state().ready||logoStory.state().fallback);console.log('READY',await page.evaluate(()=>logoStory.state()));
for(const [name,t]of (process.argv.includes('--refine')?[['fire',2],['press',5.7],['logo',13.7],['final',32]]:[['fire',2],['press',5.7],['shake',9],['logo',13.7],['small-o',16],['morph',19.2],['roll',23],['final',32]])){
 states.push(await page.evaluate(t=>logoStory.seek(t),t));await page.screenshot({path:out+name+'.png',timeout:90000});console.log(name);
}
console.log('LAYOUT',await page.evaluate(()=>({header:document.querySelector('#header').getBoundingClientRect().toJSON(),copy:document.querySelector('#copy').getBoundingClientRect().toJSON(),scroll:scrollY,body:document.body.scrollHeight,film:document.querySelector('#film').clientHeight})));
await page.setViewportSize({width:390,height:844});for(const [name,t]of [['mobile-fire',2],['mobile-logo',13.7],['mobile-final',32]]){await page.evaluate(t=>logoStory.seek(t),t);await page.screenshot({path:out+name+'.png',timeout:90000});console.log(name);}
await fs.writeFile(out+'first-checks.json',JSON.stringify({errors,bad,states},null,2));console.log(JSON.stringify({errors,bad}));
}finally{await browser.close();}
