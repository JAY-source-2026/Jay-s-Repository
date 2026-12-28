const frame=document.getElementById('previewFrame');
const params=new URLSearchParams(location.search);
let page=params.get('page')==='archive'?'archive':'home';
let version=params.get('version')==='original'?'original':'sample';
let archiveHash='#firestop/recognition';
function sync(){
  document.querySelectorAll('[data-page]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.page===page)));
  document.querySelectorAll('[data-version]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.version===version)));
  document.getElementById('reviewStatus').textContent=(page==='home'?'첫 화면':'자료실')+' · '+(version==='sample'?'새 샘플':'기존 공개본');
  const url=new URL(location.href);url.searchParams.set('page',page);url.searchParams.set('version',version);history.replaceState(null,'',url);
}
function load(){
  const file=page==='archive'?(version==='sample'?'archive.html':'archive-original.html'):(version==='sample'?'index.html':'home-original.html');
  frame.src='snapshot/'+file+(page==='home'?'?intro=off':archiveHash);
  sync();
}
document.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>{page=button.dataset.page;load();}));
document.querySelectorAll('[data-version]').forEach(button=>button.addEventListener('click',()=>{
  if(frame.contentWindow.location.pathname.includes('archive'))archiveHash=frame.contentWindow.location.hash;
  version=button.dataset.version;load();
}));
frame.addEventListener('load',()=>{
  const path=frame.contentWindow.location.pathname;
  if(path.includes('archive')){page='archive';archiveHash=frame.contentWindow.location.hash;}
  else if(path.endsWith('/index.html')||path.endsWith('/home-original.html'))page='home';
  sync();
});
load();
