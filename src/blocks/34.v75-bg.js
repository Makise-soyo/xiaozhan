/* soyorin v75 · 全站背景选择
   - 在「主题装扮」面板底部加一栏「全站背景」：默认（每页各自配图）+ 新上传的 11 张 + 原有 MyGO 整屏壁纸
   - 选中后把图片 URL 写进 html 上的内联 CSS 变量（不新增任何 !important）：
       MyGO 皮肤读 --xz-wall / --xz-wall-y（v67/v68/v70 的整屏壁纸本来就走这个变量）
       Mujica 皮肤读 --xz-mj-amb*（body::before 氛围底）、--xz-mj-b*（子页横幅）、--xz-mj-home（首页主视觉）
   - 选择存 localStorage（xzBgPick），只在本机生效；选「默认」清空变量恢复每页各自配图。 */
(function(){
  var KEY = "xzBgPick";
  var POOL = [
    { id: "w01", n: "海边的誓言", u: "assets/img/wall/w01.webp" },
    { id: "w02", n: "圣诞夜", u: "assets/img/wall/w02.webp" },
    { id: "w03", n: "花语双人", u: "assets/img/wall/w03.webp" },
    { id: "w04", n: "流金和服", u: "assets/img/wall/w04.webp" },
    { id: "w05", n: "金发眼镜", u: "assets/img/wall/w05.webp" },
    { id: "w06", n: "蓝发回眸", u: "assets/img/wall/w06.webp" },
    { id: "w07", n: "午后小憩", u: "assets/img/wall/w07.webp" },
    { id: "w08", n: "制服线稿", u: "assets/img/wall/w08.webp" },
    { id: "w09", n: "电车途中", u: "assets/img/wall/w09.webp" },
    { id: "w10", n: "物语三人", u: "assets/img/wall/w10.webp" },
    { id: "w11", n: "兔耳少女", u: "assets/img/wall/w11.webp" },
    { id: "g1", n: "MyGO 主视觉", u: "assets/img/mygo-home.webp" },
    { id: "g2", n: "MyGO 相册", u: "assets/img/mygo-album.webp" },
    { id: "g3", n: "MyGO 雨天街景", u: "https://whwfzfavquzywviodtpt.supabase.co/storage/v1/object/public/photos/4a1f889d-887e-46ca-80be-fcdf2ff9a43d/1797814146118-frapz.jpg" },
    { id: "g4", n: "MyGO 动态", u: "https://whwfzfavquzywviodtpt.supabase.co/storage/v1/object/public/photos/4a1f889d-887e-46ca-80be-fcdf2ff9a43d/1797814154163-kawpd.jpg" },
    { id: "g5", n: "放映厅", u: "https://aka.doubaocdn.com/s/H1a2FT3gzI" },
    { id: "g6", n: "音乐房", u: "https://aka.doubaocdn.com/s/QhaJnQbSJv" }
  ];
  var VARS = ["--xz-wall","--xz-wall-y","--xz-mj-amb","--xz-mj-ambs","--xz-mj-ambp","--xz-mj-ambop","--xz-mj-ambf","--xz-mj-home","--xz-mj-b","--xz-mj-bs","--xz-mj-bsm","--xz-mj-bp","--xz-mj-bpm"];
  function read(){ try{ return localStorage.getItem(KEY) || ""; }catch(e){ return ""; } }
  function byId(id){ for(var i=0;i<POOL.length;i++) if(POOL[i].id===id) return POOL[i]; return null; }
  function apply(){
    var de = document.documentElement, it = byId(read());
    for(var i=0;i<VARS.length;i++){ try{ de.style.removeProperty(VARS[i]); }catch(e){} }
    if(!it){ de.removeAttribute("data-bgpic"); return; }
    de.setAttribute("data-bgpic", it.id);
    var u = "url(\"" + it.u + "\")";
    // MyGO 皮肤：整屏壁纸（v67/v68/v70 的 :root background-image 读 var(--xz-wall)）
    de.style.setProperty("--xz-wall", u);
    de.style.setProperty("--xz-wall-y", "42%");
    // Mujica 皮肤：body::before 氛围底改成整屏 cover 的所选图
    de.style.setProperty("--xz-mj-amb", "linear-gradient(180deg,rgba(8,4,7,.50) 0%,rgba(8,4,7,.28) 42%,rgba(8,4,7,.84) 100%)," + u);
    de.style.setProperty("--xz-mj-ambs", "100% 100%,cover");
    de.style.setProperty("--xz-mj-ambp", "center,center 42%");
    de.style.setProperty("--xz-mj-ambop", ".58");
    de.style.setProperty("--xz-mj-ambf", "saturate(.9) brightness(.72) contrast(1.02)");
    // Mujica 首页主视觉
    de.style.setProperty("--xz-mj-home", "linear-gradient(180deg,rgba(9,4,8,.56) 0%,rgba(8,4,7,.80) 100%)," + u);
    // Mujica 子页横幅（默认是透明人偶图 contain 摆右侧，换成所选图后改成 cover 铺满）
    de.style.setProperty("--xz-mj-b", u);
    de.style.setProperty("--xz-mj-bs", "cover");
    de.style.setProperty("--xz-mj-bsm", "cover");
    de.style.setProperty("--xz-mj-bp", "center 32%");
    de.style.setProperty("--xz-mj-bpm", "center 32%");
  }
  function paint(){
    var g = document.getElementById("bgPickGrid"); if(!g) return;
    var cur = read();
    g.querySelectorAll(".bgpick-it").forEach(function(b){
      var on = (b.getAttribute("data-bgpick") || "") === cur;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function pick(id){
    if(id && !byId(id)) id = "";
    try{ if(id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); }catch(e){}
    apply(); paint();
    var it = byId(id);
    try{ if(typeof toast === "function") toast(it ? "已切换全站背景：" + it.n : "已恢复默认背景（每页各自配图）"); }catch(e){}
  }
  function build(){
    if(document.getElementById("bgPick")) return;
    var box = document.querySelector("#themeSheet .theme-box"); if(!box) return;
    var wrap = document.createElement("div"); wrap.className = "bgpick"; wrap.id = "bgPick";
    wrap.innerHTML = '<div class="bgpick-hd"><b>全站背景</b><em>选一张，所有页面统一使用</em></div><div class="bgpick-grid" id="bgPickGrid"></div><p class="bgpick-note">只保存在这台设备上 · 选「默认」恢复每页各自配图</p>';
    box.appendChild(wrap);
    var g = wrap.querySelector("#bgPickGrid");
    g.innerHTML = '<button type="button" class="bgpick-it" data-bgpick="" title="默认（每页各自配图）"><span class="bgpick-def">默认 · 按页配图</span><b>默认</b></button>' + POOL.map(function(it){
      return '<button type="button" class="bgpick-it" data-bgpick="' + it.id + '" title="' + it.n + '"><img loading="lazy" decoding="async" alt="" src="' + it.u + '"><b>' + it.n + '</b></button>';
    }).join("");
    g.addEventListener("click", function(e){
      var b = e.target && e.target.closest ? e.target.closest(".bgpick-it") : null; if(!b) return;
      pick(b.getAttribute("data-bgpick") || "");
    });
  }
  function init(){
    build(); apply(); paint();
    var sheet = document.getElementById("themeSheet");
    if(sheet && window.MutationObserver){
      try{ new MutationObserver(function(){ if(sheet.classList.contains("on")) paint(); }).observe(sheet, { attributes: true, attributeFilter: ["class"] }); }catch(e){}
    }
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.__xzV75 = { pool: POOL, pick: pick, current: read, apply: apply };
})();