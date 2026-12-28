import { chromium } from '/tmp/doenc-menu-review/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

const mode=process.argv[2] || 'before';
const out=new URL('./review/',import.meta.url).pathname;
await fs.mkdir(out,{recursive:true});
const source='http://127.0.0.1:8000/concepts/menu-quiet-sample/snapshot/';
const base='http://127.0.0.1:8000/concepts/navigation-archive-sample/snapshot/';
const browser=await chromium.launch({executablePath:'/home/codespace/.cache/ms-playwright/chromium-1194/chrome-linux/chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-webgl']});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const errors=[],bad=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:8000/')&&r.status()>=400)bad.push({url:r.url(),status:r.status()});});
try {
  if(mode==='reference') {
    const reference='https://www.eyecapkorea.com/ko/support/resources';
    for(const [width,height] of [[1366,1000],[390,1000]]) {
      await page.setViewportSize({width,height});
      await page.goto(reference,{waitUntil:'networkidle',timeout:45000});
      await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:out+`eyecap-${width}.png`,fullPage:true});
      console.log(JSON.stringify(await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,headings:[...document.querySelectorAll('h1,h2,h3')].map(e=>e.innerText),inputs:[...document.querySelectorAll('input')].map(e=>({placeholder:e.placeholder,type:e.type})),buttons:[...document.querySelectorAll('main button')].map(e=>e.innerText)}))));
    }
    await fs.writeFile(out+'eyecap-visible-text.txt',await page.locator('body').innerText());
    await fs.writeFile(out+'eyecap-source.json',JSON.stringify({url:reference,capturedAt:new Date().toISOString(),purpose:'Public resources page visual comparison only'},null,2));
  } else if(mode==='menu-label') {
    const renders=[];
    for(const [width,height] of [[1366,768],[390,900],[320,900]]) {
      await page.setViewportSize({width,height});
      await page.goto(base+'archive.html#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-table').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      renders.push(await page.locator('.archive-regulation').evaluate(link=>({
        viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,
        text:link.textContent,href:link.getAttribute('href'),fontSize:getComputedStyle(link).fontSize,
        fontWeight:getComputedStyle(link).fontWeight,color:getComputedStyle(link).color
      })));
      await page.screenshot({path:out+`regulation-label-${width}.png`});
    }
    await fs.writeFile(out+'regulation-label-render.json',JSON.stringify({renders,errors,bad},null,2));
    console.log(JSON.stringify({renders,errors,bad}));
  } else if(mode==='before') {
    await page.goto(source+'archive.html#firestop/recognition',{waitUntil:'load'});
    await page.locator('.archive-table').waitFor();
    await page.screenshot({path:out+'archive-before-desktop.png'});
    console.log('First titles',await page.locator('.archive-subject').allTextContents());
    await page.locator('.archive-subject').first().click();
    await page.locator('.post').waitFor();
    await page.screenshot({path:out+'archive-before-post.png'});
    await page.setViewportSize({width:390,height:1000});
    await page.goto(source+'archive.html#firestop/recognition',{waitUntil:'load'});
    await page.locator('.archive-table').waitFor();
    await page.screenshot({path:out+'archive-before-mobile.png'});
    console.log(JSON.stringify({errors,bad}));
  } else if(mode==='look') {
    for(const [width,height] of [[1366,768],[390,1100],[320,1000]]) {
      await page.setViewportSize({width,height});
      await page.goto(base+'index.html?intro=off',{waitUntil:'load'});
      await page.locator('#signatureProductScene.is-ready').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:out+`home-${width}.png`});
      if(width===1366||width===390){
        await page.locator('[data-category="shutter"] .signature-category-trigger').click();
        await page.locator('[data-shutter-group="other"]').click();
        await page.screenshot({path:out+`home-shutter-${width}.png`});
      }
      await page.goto(base+'archive.html#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-table').waitFor();
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:out+`archive-${width}.png`});
      if(width===1366) {
        await page.locator('.archive-subject').first().click();
        await page.locator('.post').waitFor();
        await page.evaluate(()=>scrollTo(0,0));
        await page.screenshot({path:out+'archive-post-1366.png'});
      }
      console.log('Captured',width);
    }
    console.log(JSON.stringify({errors,bad}));
  } else if(mode==='verify'||mode==='polish') {
    const layouts=[];
    const checks=[];
    for(const [width,height] of [[1366,768],[1440,900],[1024,768],[390,1100],[320,1000]]) {
      await page.setViewportSize({width,height});
      let homeLayout=null;
      if(mode==='verify') {
      await page.goto(base+'index.html?intro=off',{waitUntil:'load'});
      await page.locator('#signatureProductScene.is-ready').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      homeLayout=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,broken:[...document.querySelectorAll('.signature-hero img')].filter(img=>!img.complete||!img.naturalWidth).map(img=>img.src)}));
      assert.ok(homeLayout.scrollWidth<=width,JSON.stringify(homeLayout));
      assert.equal(homeLayout.broken.length,0);
      assert.equal(await page.locator('#signatureShutterMenu').isVisible(),false);
      await page.screenshot({path:out+`home-${width}.png`});
      if(width===1366||width===390) await page.screenshot({path:out+`home-${width}.jpg`,quality:85});
      for(const key of await page.locator('[data-product-select]').evaluateAll(els=>els.map(el=>el.dataset.productSelect))) {
        await page.locator(`[data-product-select="${key}"]`).click();
        assert.equal(await page.locator(`[data-product-select="${key}"]`).getAttribute('aria-pressed'),'true');
      }
      const shutterTrigger=page.locator('[data-category="shutter"] .signature-category-trigger');
      await shutterTrigger.focus();
      await page.keyboard.press('ArrowDown');
      assert.equal(await shutterTrigger.getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('#signatureFirestopMenu').isVisible(),false);
      for(const group of ['screen','steel','other']) {
        const toggle=page.locator(`[data-shutter-group="${group}"]`);
        if(await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();
        for(const key of await page.locator(`[data-shutter-items="${group}"] [data-shutter-select]`).evaluateAll(els=>els.map(el=>el.dataset.shutterSelect))) {
          await page.locator(`[data-shutter-select="${key}"]`).click();
          assert.equal(await page.locator(`[data-shutter-select="${key}"]`).getAttribute('aria-pressed'),'true');
        }
      }
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      }
      await page.goto(base+'archive.html#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-table').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.evaluate(()=>scrollTo(0,0));
      const archiveLayout=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,firstRowTop:document.querySelector('.archive-table tbody').getBoundingClientRect().top}));
      assert.ok(archiveLayout.scrollWidth<=width,JSON.stringify(archiveLayout));
      assert.equal(await page.locator('#archiveCategoryNav a').count(),4);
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
      await page.goto(base+'archive.html#firestop/recognition',{waitUntil:'load'});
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
    const shell=base.replace('snapshot/','');
    await page.setViewportSize({width:1366,height:832});
    await page.goto(shell+'?page=archive',{waitUntil:'load'});
    let frame=page.frameLocator('#previewFrame');
    await frame.locator('#archiveCategoryNav a').first().waitFor();
    await page.locator('[data-version="before"]').click();
    await frame.locator('link[href*="before-final/archive-sample.css"]').waitFor({state:'attached'});
    await frame.locator('.archive-table').waitFor();
    await page.locator('[data-version="sample"]').click();
    await frame.locator('link[href^="../archive-sample.css?v="]').waitFor({state:'attached'});
    await frame.locator('.archive-table').waitFor();
    await page.screenshot({path:out+'archive-polished-shell.png'});
    for(const [width,height] of [[1366,768],[390,1100]]) {
      await page.setViewportSize({width,height});
      await page.goto(base+'archive-before-final.html#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-table').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:out+`archive-previous-${width}.jpg`,quality:85});
      await page.goto(base+'archive.html#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-subject').first().click();
      await page.locator('.post').waitFor();
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:out+`archive-polished-post-${width}.png`});
    }
    let externalStatus=null;
    if(process.env.GITHUB_TOKEN){
      const external=await page.request.get('https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/navigation-archive-sample/',{headers:{'X-Github-Token':process.env.GITHUB_TOKEN},maxRedirects:0});
      externalStatus=external.status();
    }
    await fs.writeFile(out+(mode==='polish'?'polish-checks.json':'checks.json'),JSON.stringify({layouts,checks,errors,bad,externalStatus,scope:'Archive navigation, document controls and responsive UI. Homepage unchanged.'},null,2));
    assert.equal(errors.length,0,JSON.stringify(errors));
    assert.equal(bad.length,0,JSON.stringify(bad));
    console.log(JSON.stringify({viewports:layouts.length,archiveChecks:checks.length,errors,bad,externalStatus}));
  } else if(mode==='capture') {
    for(const [width,height] of [[1366,768],[390,1100]]) {
      await page.setViewportSize({width,height});
      for(const [name,file] of [['home','index.html?intro=off'],['home-original','home-original.html?intro=off'],['archive','archive.html#firestop/recognition'],['archive-original','archive-original.html#firestop/recognition']]) {
        await page.goto(base+file,{waitUntil:'load'});
        await page.locator(name.startsWith('home')?'#signatureProductScene.is-ready':'.archive-table').waitFor();
        await page.evaluate(()=>document.fonts.ready);
        await page.evaluate(()=>scrollTo(0,0));
        await page.mouse.move(0,0);
        await page.screenshot({path:out+`${name}-${width}.jpg`,quality:85});
      }
      await page.goto(base+'archive.html#firestop/recognition',{waitUntil:'load'});
      await page.locator('.archive-subject').first().click();
      await page.locator('.post').waitFor();
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:out+`archive-post-${width}.png`});
    }
  } else if(mode==='comparison'||mode==='polish-comparison'||mode==='final-comparison') {
    const checks=[];
    const polish=mode!=='comparison';
    const final=mode==='final-comparison';
    for(const width of [1100,390,320]) {
      await page.setViewportSize({width,height:1000});
      await page.goto(base.replace('snapshot/','')+'review/'+(final?'archive-final-preview.html':polish?'archive-polish-preview.html':'comparison-preview.html'),{waitUntil:'load'});
      const frame=page.frameLocator('iframe');
      const root=final?'#doenc-archive-final-compare':polish?'#doenc-archive-polish-compare':'#doenc-navigation-archive-compare';
      await frame.locator(root).waitFor();
      for(const selectedPage of polish?['archive']:['home','archive']) {
        if(!polish)await frame.locator(`button[data-page="${selectedPage}"]`).click();
        for(const device of ['desktop','mobile']) {
          await frame.locator(`button[data-device="${device}"]`).click();
          const visible=frame.locator(`[data-variant="${polish?'다듬은 샘플':'새 샘플'}"] .compare-image:not([hidden])`);
          assert.equal(await visible.count(),1);
          if(!polish)assert.equal(await visible.getAttribute('data-page'),selectedPage);
          assert.equal(await visible.getAttribute('data-device'),device);
          assert.equal(await visible.evaluate(img=>img.complete&&img.naturalWidth>0),true);
        }
      }
      if(polish){
        await frame.getByRole('button',{name:'다음 화면',exact:true}).click();
        await frame.locator('[data-variant="이전 샘플"]').waitFor({state:'visible'});
        await frame.getByRole('button',{name:'이전 화면',exact:true}).click();
        await frame.locator('[data-variant="다듬은 샘플"]').waitFor({state:'visible'});
      }
      const layout=await frame.locator(root).evaluate(root=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
      assert.ok(layout.scroll<=layout.width);
      checks.push({width,...layout});
    }
    await fs.writeFile(out+(final?'final-comparison-checks.json':polish?'polish-comparison-checks.json':'comparison-checks.json'),JSON.stringify({checks,errors},null,2));
    assert.equal(errors.length,0,JSON.stringify(errors));
    console.log('Inline comparison controls and layout passed.');
  }
}catch(error){
  console.log('Failed page state',await page.evaluate(()=>({url:location.href,query:document.getElementById('archiveQuery')?.value,count:document.querySelectorAll('.archive-subject').length,status:document.getElementById('archiveStatus')?.textContent})));
  await page.screenshot({path:out+'failure.png'});
  throw error;
}finally{await browser.close();}
