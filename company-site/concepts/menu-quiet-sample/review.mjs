import { chromium } from '/tmp/doenc-menu-review/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

const out = new URL('./review/', import.meta.url).pathname;
await fs.mkdir(out, { recursive: true });
const base = 'http://127.0.0.1:8000/concepts/menu-quiet-sample/';
// Review the changed HTML/CSS menus; the unchanged WebGL scene is outside this sample's QA scope.
const browser = await chromium.launch({ executablePath: '/home/codespace/.cache/ms-playwright/chromium-1194/chrome-linux/chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-webgl'] });
const errors = [], failed = [], layouts = [], selected = [];
const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
page.on('pageerror', e => errors.push(e.message));
page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) failed.push({url:r.url(), status:r.status()}); });
async function ready() {
  await page.waitForSelector('#signatureProductScene.is-ready');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
}
try {
  for (const [width,height] of [[1366,768],[1440,900],[1024,768],[390,1100],[320,1000]]) {
    await page.setViewportSize({width,height});
    await page.goto(base+'snapshot/index.html?intro=off', {waitUntil:'load'});
    await ready();
    const layout = await page.evaluate(() => {
      const rect = sel => { const r=document.querySelector(sel).getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}; };
      const visible = el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
      return { width:innerWidth, scrollWidth:document.documentElement.scrollWidth, hero:rect('.signature-hero'), stage:rect('.signature-stage'), categories:rect('.signature-categories'), actions:rect('.signature-actions'), mainButton:rect('.signature-sim'), visibleMenus:[...document.querySelectorAll('.signature-submenu button')].filter(visible).map(el=>({label:el.textContent.trim(),height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width})), brokenImages:[...document.querySelectorAll('.signature-hero img')].filter(img=>!img.complete||!img.naturalWidth).map(img=>img.src) };
    });
    layouts.push(layout);
    assert.ok(layout.scrollWidth <= width, JSON.stringify(layout));
    assert.equal(layout.brokenImages.length,0);
    await page.screenshot({path:out+`quiet-${width}.png`});
    if (width===1366 || width===390) await page.screenshot({path:out+`quiet-${width}.jpg`,quality:85});
    if (width===390) await page.locator('.signature-hero').screenshot({path:out+'quiet-mobile-full.png'});
    if (width===1366 || width===390) {
      await page.evaluate(()=>document.getElementById('menuQuietStyle').disabled=true);
      await page.screenshot({path:out+`original-${width}.jpg`,quality:85});
      await page.evaluate(()=>document.getElementById('menuQuietStyle').disabled=false);
    }
    console.log('Layout checked:',width);
    if(width!==1366 && width!==390) continue;
    for (const key of await page.locator('[data-product-select]').evaluateAll(els=>els.map(el=>el.dataset.productSelect))) {
      await page.locator(`[data-product-select="${key}"]`).click();
      assert.equal(await page.locator(`[data-product-select="${key}"]`).getAttribute('aria-pressed'),'true');
    }
    for (const group of await page.locator('[data-shutter-group]').evaluateAll(els=>els.map(el=>el.dataset.shutterGroup))) {
      const toggle=page.locator(`[data-shutter-group="${group}"]`);
      if(await toggle.getAttribute('aria-expanded')!=='true') await toggle.click();
      for (const key of await page.locator(`[data-shutter-items="${group}"] [data-shutter-select]`).evaluateAll(els=>els.map(el=>el.dataset.shutterSelect))) {
        await page.locator(`[data-shutter-select="${key}"]`).click();
        assert.equal(await page.locator(`[data-shutter-select="${key}"]`).getAttribute('aria-pressed'),'true');
        selected.push({width,group,key});
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      }
    }
    await page.locator('[data-shutter-group="other"]').focus();
    const before=await page.locator('[data-shutter-group="other"]').getAttribute('aria-expanded');
    await page.keyboard.press('Enter');
    assert.notEqual(await page.locator('[data-shutter-group="other"]').getAttribute('aria-expanded'),before);
  }
  await page.setViewportSize({width:1366,height:828});
  await page.goto(base,{waitUntil:'load'});
  const frame=page.frameLocator('#previewFrame');
  await frame.locator('#signatureProductScene.is-ready').waitFor();
  await page.screenshot({path:out+'comparison-shell.png'});
  const border=()=>frame.locator('[data-product-select="board"]').evaluate(el=>getComputedStyle(el).borderTopWidth);
  assert.equal(await border(),'0px');
  await page.locator('[data-mode="original"]').click();
  assert.equal(await border(),'1px');
  await page.locator('[data-mode="quiet"]').click();
  assert.equal(await border(),'0px');
  await frame.locator('.signature-sim').click();
  await page.waitForTimeout(300);
  assert.equal(await frame.locator('#technology').count(),1);
  let externalStatus = null;
  if(process.env.GITHUB_TOKEN) {
    const external=await page.request.get('https://redesigned-fishstick-77vprgr9qxvwcrj59-8000.app.github.dev/concepts/menu-quiet-sample/',{headers:{'X-Github-Token':process.env.GITHUB_TOKEN},maxRedirects:0});
    externalStatus=external.status();
    if(externalStatus===200) assert.ok((await external.text()).includes('메뉴 정돈 샘플'));
  }
  await fs.writeFile(out+'checks.json',JSON.stringify({layouts,selected,errors,failed,toggle:true,externalStatus,scope:'HTML/CSS menu QA with browser WebGL disabled; existing 3D rendering is not revalidated.'},null,2));
  assert.equal(errors.length,0,JSON.stringify(errors));
  assert.equal(failed.length,0,JSON.stringify(failed));
  console.log(JSON.stringify({viewports:layouts.length,shutterSelections:selected.length,errors,failed,externalStatus}));
} finally { await browser.close(); }
