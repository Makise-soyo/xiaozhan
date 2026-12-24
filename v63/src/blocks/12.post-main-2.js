
/* ===================== v42 · 暗夜美术馆交互 / 灯箱 1:1 / 签文复制 / 标签页滚动记忆 ===================== */
(function(){
  // 桌面端 980px+：把 8 张画作分成 3+5 两排展墙（每排等高于原比例，撑满整行）；移动端保持 1→8 顺序双列瀑布流
  window.arrangeMuGallery = function(){
    var grid = document.getElementById('muDollGrid');
    if (!grid) return;
    var cards = {};
    grid.querySelectorAll('.mu-doll-card').forEach(function(c){ cards[c.dataset.muI] = c; });
    if (!Object.keys(cards).length) return;
    var desk = window.matchMedia('(min-width:1180px)').matches;
    if (desk){
      if (grid.querySelector('.mu-row')) return;
      grid.innerHTML = '';
      [[0,1,4],[2,3,5,6,7]].forEach(function(arr, ri){
        var row = document.createElement('div');
        row.className = 'mu-row ' + (ri ? 'mu-row-b' : 'mu-row-a');
        arr.forEach(function(i){ if (cards[i]) row.appendChild(cards[i]); });
        grid.appendChild(row);
      });
    } else {
      if (!grid.querySelector('.mu-row')) return;
      grid.innerHTML = '';
      for (var i = 0; i < 8; i++){ if (cards[i]) grid.appendChild(cards[i]); }
    }
  };
  try{
    var mq = window.matchMedia('(min-width:1180px)');
    if (mq.addEventListener) mq.addEventListener('change', function(){ if (document.getElementById('muDollGrid')) window.arrangeMuGallery(); });
  }catch(err){}

  // 画廊灯箱
  window.openMuGallery = function(i){
    var list = window.__muDolls || [];
    if (!list.length) return;
    lbOverride = list.map(function(a, k){
      var src = a[0], w = a[1], h = a[2], title = a[3], cap = a[4];
      return {
        id: 'ext-mu-' + k, url: src, title: title,
        meta: '假面人偶剧场 · ' + cap + ' · ' + w + '×' + h + ' · ' + (k + 1) + '/' + list.length + ' · 点击 1:1 看原尺寸',
        owner: null, profiles: null, noSocial: true
      };
    });
    openPhoto('ext-mu-' + i);
  };

  // 灯箱 1:1 缩放
  var lb = document.getElementById('lb'), img = document.getElementById('lbImg'), zb = document.getElementById('lbZoom');
  if (lb && img && zb){
    zb.onclick = function(e){
      e.stopPropagation();
      if (!lb.classList.contains('on')) return;
      var z = lb.classList.toggle('zoomed');
      zb.classList.toggle('on', z);
      zb.textContent = z ? '适应' : '1:1';
    };
  }

  // 画廊卡片 / 全屏看展 / 运势签复制（事件委托，重渲染后依然生效）
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var play = t.closest('#muDollPlay');
    if (play){ if (typeof openMuGallery === 'function') openMuGallery(0); return; }
    var card = t.closest('.mu-doll-card');
    if (card && card.dataset.muI != null){ if (typeof openMuGallery === 'function') openMuGallery(+card.dataset.muI); return; }
    if (t.closest('#fortuneShuffle')) return;
    var ft = t.closest('#fortuneCard');
    if (ft){
      var q = document.getElementById('ftQuote'), g = document.getElementById('ftGood'), b = document.getElementById('ftBad'), no = document.getElementById('ftNo');
      var ftSign = (ft.dataset.fskin === 'mygo') ? '春日签' : '假面运势签';
      var txt = [(no ? no.textContent + ' · ' : '') + (q ? q.textContent : ''), g ? g.textContent : '', b ? b.textContent : '', '— soyorin · ' + ftSign].filter(Boolean).join('\n');
      var done = function(){ try{ toast('签文已复制 ✓'); }catch(err){} };
      var fail = function(){ try{ toast('复制失败，请手动选择文字'); }catch(err){} };
      try{
        if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done, fail); }
        else fail();
      }catch(err){ fail(); }
    }
  });
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('mu-doll-card')) return;
    e.preventDefault();
    if (typeof openMuGallery === 'function') openMuGallery(+t.dataset.muI);
  });

  // 每个标签页的滚动位置记忆：切回来直接回到刚才看的地方；首次进入仍在顶部
  if (!window.__xzScrollMemReady && typeof window.goTab === 'function'){
    window.__xzScrollMemReady = true;
    var mem = {}, origGoTab = window.goTab;
    window.goTab = function(k, opts){
      opts = opts || {};
      var prev = (typeof tab !== 'undefined') ? tab : '';
      var fromHist = !!opts.fromHistory;
      if (!fromHist && prev && prev !== k) mem[prev] = window.scrollY || document.documentElement.scrollTop || 0;
      origGoTab(k, opts);
      if (fromHist || opts.keepScroll || prev === k) return;
      var y = mem[k] || 0;
      if (y > 0){
        requestAnimationFrame(function(){ try{ window.scrollTo(0, y); }catch(err){} });
        setTimeout(function(){ if (tab === k && Math.abs((window.scrollY || 0) - y) > 4){ try{ window.scrollTo(0, y); }catch(err){} } }, 90);
      }
    };
  }
})();
