const frame=document.getElementById('previewFrame');
const params=new URLSearchParams(location.search);
let version=params.get('version')==='before'?'before':'sample';
let archiveHash='#firestop/recognition';
function sync(){
  document.querySelectorAll('[data-version]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.version===version)));
  document.getElementById('reviewStatus').textContent='자료실 · '+(version==='sample'?'다듬은 샘플':'이전 샘플');
  const url=new URL(location.href);url.searchParams.set('page','archive');url.searchParams.set('version',version);history.replaceState(null,'',url);
}
function load(){
  const file=version==='sample'?'archive.html':'archive-before-polish.html';
  frame.src='snapshot/'+file+archiveHash;
  sync();
}
document.querySelectorAll('[data-version]').forEach(button=>button.addEventListener('click',()=>{
  if(frame.contentWindow.location.pathname.includes('archive'))archiveHash=frame.contentWindow.location.hash;
  version=button.dataset.version;load();
}));
frame.addEventListener('load',()=>{
  const path=frame.contentWindow.location.pathname;
  if(path.includes('archive'))archiveHash=frame.contentWindow.location.hash;
});
load();
