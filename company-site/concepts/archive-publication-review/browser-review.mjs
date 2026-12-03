import { chromium } from '/tmp/doenc-archive-browser/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

const mode='polish';
const out=new URL('./' + (process.argv[3] || 'local') + '/',import.meta.url).pathname;
await fs.mkdir(out,{recursive:true});
const base=process.argv[2] || 'http://127.0.0.1:8001/';
const browser=await chromium.launch({executablePath:'/home/codespace/.cache/ms-playwright/chromium-1194/chrome-linux/chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-webgl']});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const errors=[],bad=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)bad.push({url:r.url(),status:r.status()});});
try {

    const layouts=[];
    const checks=[];
    for(const [width,height] of [[1366,768],[1440,900],[1024,768],[390,1100],[320,1000]]) {
      await page.setViewportSize({width,height});
      let homeLayout=null;
      await page.goto(base+'archive.html?v=20261203e1#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-table').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.evaluate(()=>scrollTo(0,0));
      const archiveLayout=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,firstRowTop:document.querySelector('.archive-table tbody').getBoundingClientRect().top}));
      assert.ok(archiveLayout.scrollWidth<=width,JSON.stringify(archiveLayout));
      assert.equal(await page.locator('#archiveCategoryNav a').count(),4);
      assert.equal(await page.locator('.archive-regulation').textContent(),'품질인정제도란?');
      assert.equal(await page.locator('meta[name=robots]').count(),0);
      assert.equal(await page.locator('.archive-row-file').first().getAttribute('target'),'_blank');
      assert.equal((await page.locator('.archive-total').textContent()).replace(/\s/g,''),'총60건');
      assert.equal(await page.locator('.archive-subject').count(),10);
      const prefix=mode==='polish'?'archive-polished':'archive';
      await page.screenshot({path:out+`${prefix}-${width}.png`});
      if(width===1366||width===390)await page.screenshot({path:out+`${prefix}-${width}.jpg`,quality:85});
      layouts.push({home:homeLayout,archive:archiveLayout});
      console.log('Layout and selectors verified',width);
    }
    for(const width of [1366,390]) {
      await page.setViewportSize({width,height:900});
      await page.goto(base+'archive.html?v=20261203e1#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-table').waitFor();
      await page.locator('.archive-group[href="#firestop/recognition/nonmetal-pipes"]').click();
      await page.waitForFunction(()=>document.querySelector('.archive-total')?.textContent.includes('19'));
      await page.locator('.archive-pagination a[aria-label="2페이지"]').click();
      await page.waitForFunction(()=>document.getElementById('archiveStatus').textContent.includes('2/2페이지'));
      assert.equal(await page.locator('.archive-subject').count(),9);
      const listHash=await page.evaluate(()=>location.hash);
      const selectedHref=await page.locator('.archive-subject').first().getAttribute('href');
      await page.locator('.archive-subject').first().click();
      await page.locator('.post').waitFor();
      assert.equal(await page.locator('.post-back').count(),2);
      assert.equal(await page.locator('.certificate-preview-button').count()>0,true);
      await page.locator('.certificate-preview-button').first().click();
      await page.locator('#lightbox.open').waitFor();
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>!document.getElementById('lightbox').classList.contains('open'));
      await page.locator('.post-back-top').click();
      await page.locator('.archive-table').waitFor();
      assert.equal(await page.evaluate(()=>location.hash),listHash);
      assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href')),selectedHref);
      await page.locator('.archive-group[href="#firestop/recognition"]').click();
      await page.waitForFunction(()=>location.hash==='#firestop/recognition' && document.querySelector('.archive-group.on')?.getAttribute('href')==='#firestop/recognition');
      await page.locator('#archiveQuery').fill('FS-MP24-0617-15');
      await page.locator('#archiveSearch button[type="submit"]').click();
      await page.waitForFunction(()=>document.querySelectorAll('.archive-subject').length===1);
      assert.ok((await page.locator('.archive-document-code').textContent()).includes('FS-MP24-0617-15'));
      const pdf=await page.locator('.archive-row-file').getAttribute('href');
      const response=await page.request.get(base+pdf);
      assert.equal(response.status(),200);
      assert.equal((await response.body()).subarray(0,4).toString(),'%PDF');
      await page.locator('#archiveQuery').fill('없는문서123456');
      await page.locator('#archiveSearch button[type="submit"]').click();
      await page.locator('.archive-empty').waitFor();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.locator('#archiveClear').click();
      await page.waitForFunction(()=>document.querySelector('.archive-total')?.textContent.includes('60'));
      await page.locator('#archiveCategoryNav [data-category="shutter"]').click();
      await page.waitForFunction(()=>document.querySelector('.archive-total strong')?.textContent==='6');
      await page.locator('.archive-group[href="#shutter/recognition/screen"]').click();
      await page.waitForFunction(()=>document.querySelectorAll('.archive-subject').length===4);
      await page.locator('.archive-group[href="#shutter/recognition/steel"]').click();
      await page.waitForFunction(()=>document.querySelectorAll('.archive-subject').length===2);
      await page.locator('#archive-tab-other').click();
      await page.waitForFunction(()=>document.getElementById('archiveStatus').textContent.startsWith('방화셔터 기타자료'));
      assert.equal(await page.locator('.archive-row-file').count(),2);
      await page.locator('#archiveCategoryNav [data-category="software"]').click();
      await page.waitForFunction(()=>document.getElementById('archiveStatus').textContent.startsWith('설계소프트웨어 홍보자료'));
      assert.equal(await page.locator('.archive-row-file').count(),0);
      assert.equal(await page.locator('.archive-pending').count(),1);
      await page.locator('#archive-tab-other').focus();
      await page.keyboard.press('ArrowLeft');
      assert.equal(await page.evaluate(()=>document.activeElement.id),'archive-tab-promo');
      checks.push({width,pagination:true,returnFocus:true,preview:true,search:true,pdf:true,empty:true,categories:true,keyboard:true});
      console.log('Archive flows verified',width);
    }
    const externalStatus=null;
    await fs.writeFile(out+'checks.json',JSON.stringify({layouts,checks,errors,bad,externalStatus,scope:'Archive navigation, document controls and responsive UI. Homepage unchanged.'},null,2));
    assert.equal(errors.length,0,JSON.stringify(errors));
    assert.equal(bad.length,0,JSON.stringify(bad));
    console.log(JSON.stringify({viewports:layouts.length,archiveChecks:checks.length,errors,bad,externalStatus}));

}catch(error){
  console.log('Failed page state',await page.evaluate(()=>({url:location.href,query:document.getElementById('archiveQuery')?.value,count:document.querySelectorAll('.archive-subject').length,status:document.getElementById('archiveStatus')?.textContent})));
  await page.screenshot({path:out+'failure.png'});
  throw error;
}finally{await browser.close();}
