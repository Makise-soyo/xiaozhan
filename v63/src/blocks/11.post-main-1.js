
/* ===================== v41 · 假面运势签 / 命令面板 / 随机漫游 / 键盘快捷键 / 阅读进度线 ===================== */
(function(){
  var bar = document.createElement('div');
  bar.id = 'xzProgress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function upd(){
    ticking = false;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var p = h > 60 ? Math.min(1, Math.max(0, y / h)) : 0;
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    bar.classList.toggle('on', p > 0.008);
  }
  window.addEventListener('scroll', function(){ if (!ticking){ ticking = true; requestAnimationFrame(upd); } }, { passive:true });
  window.addEventListener('resize', upd, { passive:true });
  setTimeout(upd, 80);

  window.XZ_FORTUNES = [
    { q:'假面戴得再久，也别忘记摘下来的那一刻。', g:'听一首老歌', b:'逞强硬撑' },
    { q:'今夜的舞台，只为清醒的人亮灯。', g:'补一部番', b:'熬夜刷手机' },
    { q:'月光不会催促人偶，但音乐会记得每一次转身。', g:'整理歌单', b:'把事拖到明天' },
    { q:'越是想逃的台词，越值得大声念完。', g:'背十个单词', b:'自我怀疑' },
    { q:'幕布落下不是结束，是为了下一次更漂亮的登场。', g:'好好休息', b:'深夜 emo' },
    { q:'别把真心锁在后台，观众席里有人一直等你。', g:'给朋友留句话', b:'冷战' },
    { q:'玫瑰带刺，是因为它知道温柔也需要边界。', g:'早点睡', b:'勉强自己' },
    { q:'命运只是提线，落子的人始终是你。', g:'做完一件小事', b:'空想' },
    { q:'灯亮之前，先把呼吸放稳。', g:'喝一杯温水', b:'空腹硬扛' },
    { q:'所有走调的音，都能在下一小节被原谅。', g:'开口练习', b:'苛责自己' },
    { q:'你不需要永远优雅，偶尔狼狈也很真实。', g:'看番放松', b:'内耗' },
    { q:'舞会终会散场，但属于你的那束光不会。', g:'记录今天', b:'否定自己' }
  ];
  window.XZ_MYGO_FORTUNES = [
    { q:'就算迷路，也要一起走到下一个和弦。', g:'听一遍 MyGO 的歌', b:'一个人钻牛角尖' },
    { q:'今天弹错的音，会成为明天最熟悉的旋律。', g:'练一小段', b:'急着否定自己' },
    { q:'迷子でもいい、迷子でも進め。', g:'慢慢往前走一步', b:'原地打转' },
    { q:'不用急着变完美，五个人一起就是完整的乐队。', g:'找朋友聊两句', b:'把所有事都扛下' },
    { q:'把心事写进歌里，总会有人听懂。', g:'写下今天的心情', b:'假装没事' },
    { q:'雨停之前，先把伞借给身边的人。', g:'关心一下朋友', b:'只顾着逞强' },
    { q:'慢慢来，樱花和答案都会按时开。', g:'喝杯热茶', b:'催自己太紧' },
    { q:'练习室里的每一次重复，都在把梦想调准音。', g:'复习十个单词', b:'半途而废' },
    { q:'你不是一个人在台上，回头就能看见大家。', g:'说一句谢谢', b:'独自硬撑' },
    { q:'想说的话，就大声唱出来吧。', g:'把话说清楚', b:'把情绪憋回去' },
    { q:'今天的你，也值得被温柔地接住。', g:'早点休息', b:'熬夜内耗' },
    { q:'春天会来，Live 也会一直开下去。', g:'期待明天', b:'害怕开始' }
  ];
  var ftStep = 0;
  window.drawFortune = function(shuffle){
    var host = document.getElementById('fortuneSec'); if (!host) return;
    var mygoFt = (typeof siteSkin !== 'undefined' && siteSkin === 'mygo');
    var pool = mygoFt ? window.XZ_MYGO_FORTUNES : XZ_FORTUNES;
    var n = pool.length, now = new Date();
    var wantSkin = mygoFt ? 'mygo' : 'mujica';
    var curCard = host.querySelector('.fortune');
    if (!curCard || curCard.dataset.fskin !== wantSkin){
      var seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
      ftStep = seed % n;
      host.innerHTML = mygoFt
        ? '<div class="home-sec"><div class="dy-hd"><b>春日签</b><span class="more" id="fortuneShuffle">再抽一签 ↻</span></div><div class="fortune" id="fortuneCard" data-fskin="mygo"><div class="ft-mark" aria-hidden="true">♪</div><div class="ft-body"><span class="ft-eyebrow">MYGO!!!!! ORACLE · 今日签</span><p class="ft-quote" id="ftQuote"></p><div class="ft-tags"><span class="ft-good" id="ftGood"></span><span class="ft-bad" id="ftBad"></span></div></div><div class="ft-no" id="ftNo"></div></div></div>'
        : '<div class="home-sec"><div class="dy-hd"><b>假面运势签</b><span class="more" id="fortuneShuffle">再抽一签 ↻</span></div><div class="fortune" id="fortuneCard" data-fskin="mujica"><div class="ft-mark" aria-hidden="true">❦</div><div class="ft-body"><span class="ft-eyebrow">MASQUERADE ORACLE · 今日签</span><p class="ft-quote" id="ftQuote"></p><div class="ft-tags"><span class="ft-good" id="ftGood"></span><span class="ft-bad" id="ftBad"></span></div></div><div class="ft-no" id="ftNo"></div></div></div>';
    }
    if (shuffle){ var step = 1 + Math.floor(Math.random() * Math.max(1, n - 1)); ftStep = (ftStep + step) % n; }
    var f = pool[((ftStep % n) + n) % n];
    var q = document.getElementById('ftQuote'); if (q) q.textContent = '「' + f.q + '」';
    var g = document.getElementById('ftGood'); if (g) g.textContent = '宜 · ' + f.g;
    var b = document.getElementById('ftBad'); if (b) b.textContent = '忌 · ' + f.b;
    var no = document.getElementById('ftNo'); if (no) no.textContent = '第 ' + String((((ftStep % n) + n) % n) + 1).padStart(2, '0') + ' 签';
    var sh = document.getElementById('fortuneShuffle');
    if (sh) sh.onclick = function(e){
      e.stopPropagation(); drawFortune(true);
      var c = document.getElementById('fortuneCard');
      if (c){ c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
    };
  };
  window.focusFortune = function(){
    goTab('home');
    setTimeout(function(){
      var f = document.getElementById('fortuneCard');
      if (!f) return;
      try{ f.scrollIntoView({ behavior:'smooth', block:'center' }); }catch(e){ f.scrollIntoView(); }
      f.classList.remove('flash'); void f.offsetWidth; f.classList.add('flash');
    }, 90);
  };
  window.randomAnime = function(){
    if (typeof ANIME === 'undefined' || !ANIME.length){ toast('番剧库还在路上'); return; }
    var a = ANIME[Math.floor(Math.random() * ANIME.length)];
    if (typeof openAnimeSheet === 'function') openAnimeSheet(a.r);
  };

  var gPending = 0;
  document.addEventListener('keydown', function(e){
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target || {};
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || '') || t.isContentEditable) return;
    if (document.querySelector('.xs-mask')) return;
    var k = (e.key || '').toLowerCase();
    if (gPending){
      clearTimeout(gPending); gPending = 0;
      var map = { h:'home', a:'anime', m:'music', e:'english', s:'album', f:'ansy' };
      if (map[k]){ e.preventDefault(); goTab(map[k]); }
      return;
    }
    if (k === 'g'){ gPending = setTimeout(function(){ gPending = 0; }, 900); return; }
    if (k === 'r'){
      if (document.querySelector('.sheet.on,#mem.on,#lb.on,#adSheet.on,#mujicaIntro')) return;
      e.preventDefault();
      window.randomAnime();
    }
  });
})();
