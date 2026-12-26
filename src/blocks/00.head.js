(function(){
  var sk="mygo";
  try{
    var K="xz-skin", M="xz-skin-default-mygo-v1", C="xz-skin-choice";
    var stored=localStorage.getItem(K);
    var migrated=localStorage.getItem(M)==="1";
    var chosen=localStorage.getItem(C)==="1";
    var locked=localStorage.getItem("xzSkinLocked")==="1";
    // v70.3: 旧版把默认值无条件写进 xz-skin，无法区分「没选过」和「主动选 Mujica」。
    // 首次加载做一次迁移：未锁定/未显式选择的老用户统一落到 MyGO；锁定或选择标记保留原选择。
    if(migrated || chosen || locked){ sk=(stored==="mujica")?"mujica":"mygo"; }
    else { sk="mygo"; }
    localStorage.setItem(M,"1");
    localStorage.setItem(K,sk);
    localStorage.setItem("xz-theme","dark");
  }catch(e){}
  document.documentElement.setAttribute("data-skin","mujica");
  document.documentElement.setAttribute("data-look",sk);
  document.documentElement.setAttribute("data-theme","dark");
})();