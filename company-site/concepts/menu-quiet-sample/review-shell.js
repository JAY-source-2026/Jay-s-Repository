const frame = document.getElementById('previewFrame');
const buttons = [...document.querySelectorAll('[data-mode]')];
const status = document.getElementById('reviewStatus');
let mode = new URLSearchParams(location.search).get('mode') === 'original' ? 'original' : 'quiet';
function applyMode() {
  const style = frame.contentDocument?.getElementById('menuQuietStyle');
  if (style) style.disabled = mode === 'original';
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  status.textContent = mode === 'quiet' ? '메뉴 정돈안' : '기존 화면';
  const url = new URL(location.href);
  url.searchParams.set('mode', mode);
  history.replaceState(null, '', url);
}
frame.addEventListener('load', applyMode);
buttons.forEach(button => button.addEventListener('click', () => {
  mode = button.dataset.mode;
  if (!frame.contentDocument?.getElementById('menuQuietStyle')) frame.src = 'snapshot/index.html?intro=off';
  applyMode();
}));
applyMode();
