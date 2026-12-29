// Render inside HTML instead of navigating the iframe to a PDF: mobile browsers
// without a native inline PDF viewer would otherwise offer a download.
const $=id=>document.getElementById(id);
const previous=$('previous'),next=$('next'),zoom=$('zoom'),canvas=$('page'),pages=$('pages'),status=$('status');
const pdfBase='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
let pdf,pageNumber=1,rendering=false,pending=false,resizeTimer;
function controls(busy){
 previous.disabled=!pdf||busy||pageNumber<=1;
 next.disabled=!pdf||busy||pageNumber>=pdf.numPages;
 zoom.disabled=!pdf||busy;
}
async function renderPage(){
 if(!pdf)return;
 if(rendering){pending=true;return;}
 rendering=true;controls(true);status.textContent='페이지를 표시하는 중입니다.';
 try{
  const page=await pdf.getPage(pageNumber),base=page.getViewport({scale:1});
  const width=Math.max(200,pages.clientWidth-24)*Number(zoom.value);
  const viewport=page.getViewport({scale:width/base.width});
  // Bound canvas memory on phones, especially when zoomed in.
  const ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(8000000/(viewport.width*viewport.height)));
  canvas.width=Math.floor(viewport.width*ratio);canvas.height=Math.floor(viewport.height*ratio);
  canvas.style.width=viewport.width+'px';canvas.style.height=viewport.height+'px';
  await page.render({canvasContext:canvas.getContext('2d'),viewport,transform:[ratio,0,0,ratio,0,0]}).promise;
  canvas.hidden=false;canvas.setAttribute('aria-label',`인정서 ${pageNumber} / ${pdf.numPages}쪽`);
  $('pageCount').textContent=`${pageNumber} / ${pdf.numPages}`;
  status.textContent='';page.cleanup();
 }catch(error){
  canvas.hidden=true;status.textContent='페이지를 표시하지 못했습니다. 다시 시도하거나 위의 새 창 열기를 이용해 주세요.';
  console.warn('Certificate page rendering failed:',error);
 }finally{
  rendering=false;controls(false);
  if(pending){pending=false;void renderPage();}
 }
}
previous.addEventListener('click',()=>{if(pageNumber>1){pageNumber--;pages.scrollTo(0,0);void renderPage();}});
next.addEventListener('click',()=>{if(pdf&&pageNumber<pdf.numPages){pageNumber++;pages.scrollTo(0,0);void renderPage();}});
zoom.addEventListener('change',()=>void renderPage());
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>void renderPage(),150);});
try{
 const file=new URL(new URLSearchParams(location.search).get('file')||'',location.href);
 if(file.origin!==location.origin||!file.pathname.toLowerCase().endsWith('.pdf'))throw new Error('Invalid certificate URL');
 file.hash='';
 const pdfjs=await import(pdfBase+'legacy/build/pdf.mjs');
 pdfjs.GlobalWorkerOptions.workerSrc=pdfBase+'legacy/build/pdf.worker.mjs';
 pdf=await pdfjs.getDocument({url:file.href,isEvalSupported:false,cMapUrl:pdfBase+'cmaps/',cMapPacked:true,standardFontDataUrl:pdfBase+'standard_fonts/'}).promise;
 await renderPage();
}catch(error){
 status.textContent='인정서를 불러오지 못했습니다. 네트워크 연결을 확인하거나 위의 새 창 열기를 이용해 주세요.';
 console.warn('Certificate loading failed:',error);
}
