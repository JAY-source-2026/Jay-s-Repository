import {createScene} from './scene.js?v=20261111s3';
import {phase} from './common.js?v=20261111s3';
const $=s=>document.querySelector(s),film=$('#film'),play=$('#play'),replay=$('#replay'),seek=$('#seek');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),DURATION=32;
let studio,elapsed=0,paused=false,ready=false,last=0,raf=0,inView=true,fallbackActive=false;
const errors=[];
function reveal(el,p,y=15){el.style.opacity=p;el.style.transform=`translateY(${(1-p)*y}px)`;}
function captions(t){
  const end=phase(t,26.4,28.2);
  $('#copy').style.visibility=t>=26.4?'visible':'hidden';
  $('#header').style.opacity=phase(t,27.2,29.2);$('#header').style.visibility=t>=27.2?'visible':'hidden';
  reveal($('.eyebrow'),end,7);reveal($('#lineOne'),phase(t,26.8,28.6),22);reveal($('#lineTwo'),phase(t,27.45,29.25),22);
  reveal($('.subcopy'),phase(t,28.7,30.1),12);reveal($('.discover'),phase(t,29.3,30.6),10);
  $('.discover').tabIndex=t>=29.3?0:-1;$('.discover').style.visibility=t>=29.3?'visible':'hidden';
  $('#productNote').style.opacity=phase(t,28.8,30.5);$('#productNote').style.visibility=t>=28.8?'visible':'hidden';
  seek.value=t;seek.setAttribute('aria-valuetext',`${t.toFixed(1)}초 / 32초`);$('#progress').style.transform=`scaleX(${t/DURATION})`;$('#time').textContent=`${String(Math.floor(t)).padStart(2,'0')} / 32`;
}
function controls(){play.classList.toggle('is-paused',paused);const s=elapsed>=DURATION?'다시 재생':paused?'재생':'일시정지';play.setAttribute('aria-label',s);play.title=s;}
function draw(){if(studio&&!fallbackActive)studio.render(elapsed);captions(elapsed);}
function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
function schedule(){if(ready&&!paused&&!document.hidden&&inView&&!raf&&!fallbackActive)raf=requestAnimationFrame(tick);}
function tick(now){raf=0;if(paused||document.hidden||!inView){last=0;return;}if(last)elapsed=Math.min(DURATION,elapsed+Math.min((now-last)/1000,.1));last=now;draw();if(elapsed>=DURATION){paused=true;controls();last=0;$('#status').textContent='애니메이션이 끝났습니다. 다시 재생할 수 있습니다.';}else schedule();}
function pause(p){paused=p;controls();if(p)stop();else schedule();}
function restart(){elapsed=0;draw();pause(false);$('#status').textContent='불을 진압하는 로고 장면부터 다시 재생합니다.';}
function fallback(message){stop();paused=true;elapsed=DURATION;fallbackActive=true;errors.push(message);$('#fallback').hidden=false;$('#stage').style.display='none';film.classList.add('loaded');captions(DURATION);play.disabled=replay.disabled=seek.disabled=true;$('#status').textContent=message;}
function resize(){if(studio){studio.resize(film.clientWidth,film.clientHeight);draw();}}
play.addEventListener('click',()=>elapsed>=DURATION?restart():pause(!paused));replay.addEventListener('click',restart);
seek.addEventListener('input',()=>{pause(true);elapsed=Number(seek.value);draw();controls();});
$('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(film.requestFullscreen)await film.requestFullscreen();else $('#status').textContent='현재 화면 크기로 재생합니다.';}catch{$('#status').textContent='전체화면을 사용할 수 없습니다.';}});
document.addEventListener('fullscreenchange',()=>{const s=document.fullscreenElement?'전체화면 종료':'전체화면 보기';$('#fullscreen').setAttribute('aria-label',s);$('#fullscreen').title=s;resize();});
document.addEventListener('visibilitychange',()=>document.hidden?stop():schedule());
new ResizeObserver(resize).observe(film);new IntersectionObserver(e=>{inView=e[0].isIntersecting;inView?schedule():stop();},{threshold:.05}).observe(film);
reduced.addEventListener('change',()=>{if(reduced.matches){elapsed=DURATION;pause(true);draw();}});
window.logoStory={seek(t){elapsed=Math.max(0,Math.min(DURATION,t));pause(true);draw();return this.state();},play(){pause(false);},state(){return{ready,elapsed,paused,duration:DURATION,reduced:reduced.matches,fallback:fallbackActive,errors:[...errors],scene:studio?.getState(),sloganVisible:elapsed>=26.4};}};
try{
  await document.fonts.ready;
  studio=await createScene($('#stage'),()=>fallback('3D 화면 연결이 끊어져 완성 이미지를 표시합니다.'));
  elapsed=reduced.matches?DURATION:0;paused=reduced.matches;studio.resize(film.clientWidth,film.clientHeight);
  ready=true;play.disabled=replay.disabled=seek.disabled=false;draw();controls();film.classList.add('loaded');
  $('#status').textContent=reduced.matches?'동작 줄이기 설정에 따라 완성 화면을 표시합니다. 재생 버튼으로 전체 이야기를 볼 수 있습니다.':'32초 브랜드 애니메이션을 재생합니다.';
  schedule();
}catch(e){console.error(e);fallback('이 브라우저에서 3D를 사용할 수 없어 완성 화면을 표시합니다.');}
