
/* ===================== v53 · MyGO!!!!! 春日相册：轮播 / 不裁剪排版 / 分类 / 灯箱 ===================== */
(function(){
  var MYGO_GAP = 12;
  var slideTimer = null;
  var activeCat = 'all';

  function isMygo(){ return document.documentElement.getAttribute('data-look') === 'mygo'; }
  function getCards(){
    var grid = document.getElementById('mygoGrid');
    if (!grid) return [];
    if (!grid._mygoCards || !grid._mygoCards.length){
      grid._mygoCards = Array.prototype.slice.call(grid.querySelectorAll('.mygo-card'));
    }
    return grid._mygoCards;
  }

  function paintSlide(k){
    var hero = document.getElementById('mygoHero');
    if (!hero) return;
    var slides = hero.querySelectorAll('.mygo-hero-slide');
    if (!slides.length) return;
    var n = slides.length;
    k = ((k % n) + n) % n;
    for (var i = 0; i < n; i++) slides[i].classList.toggle('on', i === k);
    hero.querySelectorAll('.mygo-hero-dot').forEach(function(d, i){ d.classList.toggle('on', i === k); });
    hero.dataset.slide = String(k);
  }
  function armSlideTimer(){
    if (slideTimer){ clearInterval(slideTimer); slideTimer = null; }
    if (!isMygo()) return;
    slideTimer = setInterval(function(){
      var hero = document.getElementById('mygoHero');
      if (!hero || document.hidden || !isMygo()) return;
      var slides = hero.querySelectorAll('.mygo-hero-slide');
      if (!slides.length) return;
      var k = (parseInt(hero.dataset.slide || '0', 10) + 1) % slides.length;
      paintSlide(k);
    }, 4600);
  }

  window.startMygoHome = function(){
    var hero = document.getElementById('mygoHero');
    if (!hero) return;
    paintSlide(parseInt(hero.dataset.slide || '0', 10) || 0);
    armSlideTimer();
  };
  window.stopMygoHome = function(){
    if (slideTimer){ clearInterval(slideTimer); slideTimer = null; }
  };

  window.arrangeMygoGallery = function(){
    var grid = document.getElementById('mygoGrid');
    if (!grid || !isMygo()) return;
    var cards = getCards();
    if (!cards.length) return;
    var w = grid.clientWidth || ((grid.parentElement && grid.parentElement.clientWidth) ? grid.parentElement.clientWidth - 32 : 0);
    if (!w) return;
    var visible = cards.filter(function(c){ return !c.hidden; });

    // 移动端：双列瀑布流（按原比例、不裁剪，筛选后自动重排）
    if (w < 720){
      if (grid.dataset.mode !== 'cols'){
        grid.innerHTML = '';
        cards.forEach(function(c){ grid.appendChild(c); });
        grid.dataset.mode = 'cols';
      }
      grid.classList.remove('is-rows');
      grid.classList.add('is-cols');
      return;
    }

    // 桌面端：等比例 Justified Rows 展墙（每排等高于原比例并撑满，稀疏尾排限宽居中）
    grid.classList.remove('is-cols');
    grid.classList.add('is-rows');
    grid.dataset.mode = 'rows';
    if (!visible.length){ grid.innerHTML = ''; return; }

    var targetH = w >= 1260 ? 232 : w >= 980 ? 208 : 178;
    var rows = [], cur = [], sum = 0;
    visible.forEach(function(c){
      var ar = parseFloat(c.style.getPropertyValue('--ar')) || 1;
      if (cur.length){
        var projH = (w - MYGO_GAP * cur.length) / (sum + ar);
        if (projH < targetH * 0.82){
          rows.push(cur); cur = []; sum = 0;
        }
      }
      cur.push(c); sum += ar;
      if (cur.length >= 5){ rows.push(cur); cur = []; sum = 0; }
    });
    if (cur.length) rows.push(cur);

    grid.innerHTML = '';
    rows.forEach(function(row){
      var rowEl = document.createElement('div');
      rowEl.className = 'mygo-row';
      var n = row.length;
      var rowSum = row.reduce(function(a, c){ return a + (parseFloat(c.style.getPropertyValue('--ar')) || 1); }, 0);
      var fullH = (w - MYGO_GAP * (n - 1)) / rowSum;
      if (n === 1 || fullH > 360){
        var cappedH = Math.min(fullH, 340);
        var capW = Math.min(w, Math.round(cappedH * rowSum + MYGO_GAP * (n - 1)));
        rowEl.style.maxWidth = capW + 'px';
        rowEl.classList.add('cap');
      }
      row.forEach(function(c){ rowEl.appendChild(c); });
      grid.appendChild(rowEl);
    });
  };

  window.applyMygoFilter = function(cat, silent){
    activeCat = cat || 'all';
    var grid = document.getElementById('mygoGrid');
    if (!grid) return;
    var cards = getCards();
    cards.forEach(function(c){ c.hidden = !(activeCat === 'all' || c.dataset.cat === activeCat); });
    document.querySelectorAll('#mygoCats [data-mygo-cat]').forEach(function(b){
      var on = b.dataset.mygoCat === activeCat;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    window.arrangeMygoGallery();
    if (!silent){
      var visible = cards.filter(function(c){ return !c.hidden; }).length;
      if (typeof toast === 'function') toast('已筛选 · ' + visible + ' 幅');
    }
  };

  window.openMygoGallery = function(i){
    var list = window.__mygoArts || [];
    if (!list.length) return;
    i = parseInt(i, 10) || 0;
    if (i < 0 || i >= list.length) i = 0;
    lbOverride = list.map(function(a, k){
      var src = a[0], w = a[1], h = a[2], title = a[3], cap = a[4];
      return {
        id: 'ext-mygo-' + k, url: src, title: title,
        meta: 'MyGO!!!!! 春日相册 · ' + cap + ' · ' + w + '×' + h + ' · 点击 1:1 看原尺寸',
        owner: null, profiles: null, noSocial: true
      };
    });
    openPhoto('ext-mygo-' + i);
  };

  window.initMygoHome = function(){
    var grid = document.getElementById('mygoGrid');
    if (!grid) return;
    if (!grid._mygoCards || !grid._mygoCards.length){
      grid._mygoCards = Array.prototype.slice.call(grid.querySelectorAll('.mygo-card'));
    }
    window.applyMygoFilter(activeCat, true);
    window.startMygoHome();
    requestAnimationFrame(function(){ window.arrangeMygoGallery(); });
    setTimeout(function(){ window.arrangeMygoGallery(); }, 90);
  };

  // 事件委托：主视觉切换 / 相册筛选 / 全屏看展 / 卡片灯箱
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var dot = t.closest('.mygo-hero-dot');
    if (dot){
      e.preventDefault(); e.stopPropagation();
      paintSlide(parseInt(dot.dataset.mygoDot, 10) || 0);
      armSlideTimer();
      return;
    }
    var slide = t.closest('#mygoHero .mygo-hero-slide');
    if (slide){ window.openMygoGallery(slide.dataset.mygoI); return; }
    var cat = t.closest('#mygoCats [data-mygo-cat]');
    if (cat){ e.preventDefault(); window.applyMygoFilter(cat.dataset.mygoCat); return; }
    if (t.closest('#mygoPlay')){
      var vis = getCards().filter(function(c){ return !c.hidden; });
      if (vis.length) window.openMygoGallery(vis[0].dataset.mygoI);
      return;
    }
    var card = t.closest('.mygo-card');
    if (card){ window.openMygoGallery(card.dataset.mygoI); return; }
  });

  document.addEventListener('keydown', function(e){
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('mygo-card')) return;
    e.preventDefault();
    window.openMygoGallery(t.dataset.mygoI);
  });

  var rzT = null;
  window.addEventListener('resize', function(){
    clearTimeout(rzT);
    rzT = setTimeout(function(){ if (isMygo()) window.arrangeMygoGallery(); }, 120);
  });

  window.addEventListener('xz-skinchange', function(e){
    var sk = e && e.detail ? e.detail.skin : '';
    if (sk === 'mygo'){
      if (document.getElementById('mygoGrid')) window.initMygoHome();
    } else {
      window.stopMygoHome();
    }
  });

  // 脚本加载时若首页已渲染（或稍后渲染），补一次初始化
  if (document.getElementById('mygoGrid')) window.initMygoHome();
  window.addEventListener('load', function(){ if (document.getElementById('mygoGrid')) window.initMygoHome(); });
})();
