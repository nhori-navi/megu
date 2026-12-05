// fz.js：文字の大きさ（MeguMiru 版23。MichiMiru の設定「文字の大きさ」walk_font＝1／1.15／1.3 をそのまま使う。MichiMiru は変えない）
// 大きくするのは文字の部分（今日・図鑑・計画・設定のページ、下から出る説明、はじめての紹介）。地図・地図の上のボタン・下のタブはそのまま
(function () {
  const FZ_OK = ['1', '1.15', '1.3'];
  function fzApply() {
    let v = '1'; try { v = localStorage.getItem('walk_font') || '1'; } catch (e) {}
    if (!FZ_OK.includes(v)) v = '1';
    document.documentElement.style.setProperty('--fz', v);
  }
  fzApply();
  window.addEventListener('storage', e => { if (!e.key || e.key === 'walk_font') fzApply(); }); // MichiMiru で変えたら、すぐ合わせる（同じアドレスなので届く）
  document.addEventListener('visibilitychange', () => { if (!document.hidden) fzApply(); });
  const st = document.createElement('style');
  st.textContent = '.panel>*,#sheetBody,#introBody{zoom:var(--fz,1)}';
  document.head.appendChild(st);
  const set = document.getElementById('p-set'), h = set && set.querySelector('h2');
  if (h) { const n = document.createElement('p'); n.id = 'fzNote'; n.style.cssText = 'margin:0 0 8px;font-size:12px;opacity:.75';
    n.textContent = '文字の大きさは、MichiMiru の設定（設定 →「画面の明るさ・文字の大きさ」）に合わせています'; h.after(n); }
})();
