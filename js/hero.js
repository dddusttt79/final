/* ============================================================
   封面人形方陣：100 對伴侶依序出現，數字從 0% 數到 69%
   69 對女女（紫）、31 對男男（綠），排列順序和 Q2 的人形方陣相同
   ============================================================ */
(function () {
  var grid = document.querySelector('.hero-grid');
  var num = document.querySelector('.hero-count');
  if (!grid) return;

  var TOTAL = 100;
  var FF = 69;          // 女女對數（每 100 對）
  var DURATION = 2200;  // 動畫總長（毫秒）
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 產生 100 對小人
  for (var i = 0; i < TOTAL; i++) {
    var pair = document.createElement('span');
    pair.className = 'hero-pair ' + (i < FF ? 'is-ff' : 'is-mm');
    pair.style.animationDelay = (reduced ? 0 : Math.round(i * (DURATION - 400) / TOTAL)) + 'ms';
    pair.innerHTML = '<i></i><i></i>';
    grid.appendChild(pair);
  }

  if (!num) return;
  if (reduced) { num.textContent = FF; return; }

  // 數字跟著小人出現的進度往上數（只數紫色的部分）
  var start = null;
  function tick(t) {
    if (start === null) start = t;
    var shown = Math.min(TOTAL, Math.floor((t - start) / ((DURATION - 400) / TOTAL)) + 1);
    num.textContent = Math.min(shown, FF);
    if (shown < TOTAL) requestAnimationFrame(tick);
    else num.textContent = FF;
  }
  requestAnimationFrame(tick);
})();
