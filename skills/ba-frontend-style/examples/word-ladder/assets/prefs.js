// 阅读偏好仅写入本地浏览器，不改变词库或分级结果。
const key = 'ba-sample:word-ladder:reading:v1';
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const opener = document.getElementById('open-prefs');
const sizes = ['standard', 'large', 'xl'];
function readPrefs() {
  let stored;
  try { stored = JSON.parse(localStorage.getItem(key)); } catch {}
  return {
    font: sizes.includes(stored?.font) ? stored.font : 'standard',
    motion: stored?.motion !== false
  };
}
let prefs = readPrefs();
const dialog = document.createElement('dialog');
dialog.id = 'prefs-dialog';
dialog.setAttribute('aria-labelledby','prefs-title');
dialog.className='ba-theme ba-dialog ba-dialog--wide';
dialog.innerHTML = `
<form method="dialog">
    <header class="ba-dialog__header">
      <h2 class="ba-heading" id="prefs-title">阅读设置</h2>
      <button class="ba-dialog__close" id="prefs-close" type="button" aria-label="关闭阅读设置">
        <svg class="ba-icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M5.5 5.5 22.5 22.5M5.5 22.5 22.5 5.5" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linecap="round"/></svg>
      </button>
    </header>
    <div class="ba-dialog__body pref-body">
      <div class="ba-options">
        <div class="ba-options-nav" role="tablist" aria-label="设置分类" aria-orientation="vertical">
          <button type="button" class="ba-options-tab" role="tab" id="tab-type" aria-selected="true" aria-controls="panel-type" tabindex="0" autofocus>文字显示</button>
          <button type="button" class="ba-options-tab" role="tab" id="tab-motion" aria-selected="false" aria-controls="panel-motion" tabindex="-1">界面动效</button>
          <svg class="ba-motifs" viewBox="0 0 88 18" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m2 15 6-11 6 11zM25 5l10 10m0-10L25 15M46 10h12m-6-6v12"/><circle cx="76" cy="10" r="6"/></g></svg>
        </div>
        <div class="ba-options-pane">
          <section class="ba-options-panel" role="tabpanel" id="panel-type" aria-labelledby="tab-type">
            <div class="ba-option-group">
              <h3 class="ba-option-title" id="pref-size-label">释义字号</h3>
              <div class="ba-option-choices" role="radiogroup" aria-labelledby="pref-size-label">
                <label class="ba-radio"><input id="font-standard" name="font" value="standard" type="radio">标准</label>
                <label class="ba-radio"><input id="font-large" name="font" value="large" type="radio">大号</label>
                <label class="ba-radio"><input id="font-xl" name="font" value="xl" type="radio">特大</label>
              </div>
            </div>
            <div class="ba-option-group">
              <h3 class="ba-option-title">释义预览</h3>
              <div class="pref-demo">
                <b lang="en">abandon</b>
                <div><i lang="en">vt.</i><span>放弃，抛弃，遗弃</span></div>
                <div><i lang="en">n.</i><span>放任，无拘束，狂热</span></div>
              </div>
            </div>
          </section>
          <section class="ba-options-panel" role="tabpanel" id="panel-motion" aria-labelledby="tab-motion" hidden>
            <div class="ba-option-group">
              <h3 class="ba-option-title" id="pref-fx-label">页面动画与点击光效</h3>
              <div class="ba-setting">
                <div class="ba-setting__title">动效状态 <output class="ba-setting__value" id="motion-state" for="motion-toggle"></output></div>
                <p class="ba-setting__help" id="pref-fx-hint"></p>
                <label class="ba-button switch-button">
                  <input type="checkbox" id="motion-toggle" role="switch" aria-labelledby="pref-fx-label" aria-describedby="pref-fx-hint">
                  <span>切换</span>
                </label>
              </div>
            </div>
            <div class="ba-option-group">
              <h3 class="ba-option-title">动效预览</h3>
              <div class="fx-demo" aria-hidden="true">
                <span class="fx-sample"><b lang="en">abandon</b><span> B1–B2 </span></span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
    <footer class="ba-dialog__footer">
      <span class="ba-help">保存后仅在当前浏览器生效</span>
      <div class="pref-actions">
        <button class="ba-button ba-button--secondary" id="prefs-cancel" type="button">取消</button>
        <button class="ba-button ba-button--accent" id="prefs-save" type="submit" value="save">保存设置</button>
      </div>
    </footer>
  </form>`;
document.body.append(dialog);
opener?.setAttribute('aria-haspopup','dialog');
opener?.setAttribute('aria-controls',dialog.id);

const form = dialog.querySelector('form');
const motion = dialog.querySelector('#motion-toggle');
const preview = dialog.querySelector('.pref-demo');

const tablist = dialog.querySelector('[role=tablist]');
const tabs = Array.from(tablist.querySelectorAll('[role=tab]'));
const narrow = matchMedia('(max-width:520px)');
function orient() {
  tablist.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
}
orient();
narrow.addEventListener('change', orient);
function pickTab(next, focus) {
  for (const tab of tabs) {
    const active = next === tab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
  dialog.querySelector('.pref-body').scrollTop = 0;
  if (focus) next.focus({preventScroll:true});
  if (next.id==='tab-motion') sampleMotion();
}
for (const tab of tabs) tab.addEventListener('click', () => pickTab(tab, true));
tablist.addEventListener('keydown', e => {
  if (!tabs.includes(e.target)) return;
  const i = tabs.indexOf(e.target);
  const prev = narrow.matches ? 'ArrowLeft' : 'ArrowUp';
  const next = narrow.matches ? 'ArrowRight' : 'ArrowDown';
  const choices = {Home:0, End:tabs.length-1, [prev]:(i+tabs.length-1)%tabs.length, [next]:(i+1)%tabs.length};
  if (!Object.hasOwn(choices, e.key)) return;
  e.preventDefault();
  pickTab(tabs[choices[e.key]], true);
});
function sampleMotion() {
  const cell = dialog.querySelector('.fx-sample');
  for (const target of [cell,cell.lastElementChild]) target.getAnimations().forEach(a=>a.cancel());
  if (!motion.checked || reduce.matches) return;
  cell.animate([{transform:'translateX(-25px)',opacity:.15},{transform:'translateX(0)',opacity:1}],{duration:410,easing:'ease-out'});
  cell.lastElementChild.animate([{transform:'scale(.66)',opacity:.1},{transform:'scale(1.12)',opacity:1},{transform:'scale(1)'}],{duration:360,delay:195,fill:'backwards',easing:'ease-out'});
}
function syncControls() {
  preview.dataset.size = form.elements.font.value;
  motion.setAttribute('aria-checked',String(motion.checked));
  dialog.querySelector('#motion-state').value = motion.checked ? 'ON' : 'OFF';
  dialog.querySelector('#pref-fx-hint').textContent = reduce.matches
    ? '系统已开启减弱动态效果，当前暂停动效。'
    : motion.checked ? '页面切换时播放动画，点击时显示光效。' : '页面直接显示，点击时不播放光效。';
  if (!dialog.querySelector('#panel-motion').hidden) sampleMotion();
}
function apply() {
  const enabled = prefs.motion && !reduce.matches;
  root.dataset.readingSize = prefs.font;
  root.dataset.motion = enabled ? 'on' : 'off';
  window.dispatchEvent(new CustomEvent('ladder-motion',{detail:{enabled}}));
}
apply();
reduce.addEventListener('change', () => {
  apply();
  if (dialog.open) syncControls();
});
opener?.addEventListener('click', () => {
  if (dialog.open) return;
  form.elements.font.value = prefs.font;
  motion.checked = prefs.motion;
  pickTab(tabs[0], false);
  syncControls();
  dialog.showModal();
  dialog.querySelector('.pref-body').scrollTop = 0;
});
form.addEventListener('change',syncControls);
for(const id of ['prefs-close','prefs-cancel']){
  dialog.querySelector('#'+id).addEventListener('click', () => dialog.close('cancel'));
}
dialog.addEventListener('close', () => {
  if (!dialog.open && opener?.isConnected) opener.focus({preventScroll:true});
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  prefs = {font:form.elements.font.value, motion:motion.checked};
  try {localStorage.setItem(key,JSON.stringify(prefs));} catch {}
  dialog.close('save');
  apply();
});
