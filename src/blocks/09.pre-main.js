
(function(){
  var el=document.getElementById('mujicaIntro');
  if(!el) return;
  var introSkin='mygo'; try{ introSkin=document.documentElement.getAttribute('data-look')||localStorage.getItem('xz-skin')||'mygo'; }catch(e){}
  var mygoIntro = introSkin==='mygo';
  if (mygoIntro){
    el.classList.add('mj-intro-mygo');
    var fi=el.querySelector('.mj-intro-frame img'); if(fi){ fi.setAttribute('data-xz-fb','1'); fi.onerror=function(){this.onerror=null;this.src='assets/img/mygo-fallback.webp';}; fi.width=1200; fi.height=813; fi.src='assets/img/mygo-gallery-01.webp'; fi.alt='MyGO!!!!! 雨后天晴'; }
    var orn=el.querySelector('.mj-intro-orn'); if(orn) orn.textContent='♪';
    var eb=el.querySelector('.mj-intro-eyebrow'); if(eb) eb.textContent='MYGO!!!!! · 迷星叫';
    var tt=el.querySelector('.mj-intro-title'); if(tt) tt.innerHTML='欢迎来到 <em>MyGO!!!!!</em> 的世界';
    var sb=el.querySelector('.mj-intro-sub'); if(sb) sb.textContent='迷子でも、一緒に奏でよう · 雨后天晴';
    var vb=el.querySelector('.mj-intro-voice'); if(vb) vb.style.display='none';
    var skp=el.querySelector('#mjIntroSkip'); if(skp) skp.textContent='♪ 进入春日乐队';
  }
  var de=document.documentElement, reduce=false;
  try{ reduce=matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  if(reduce){ el.remove(); return; }
  var seen=false;
  try{ seen = sessionStorage.getItem('xzIntroSeen')==='1'; }catch(e){}
  if(seen){ el.remove(); return; }
  de.classList.add('mj-intro-lock');
  var done=false, started=false, introStart=0, voiceUsed=false;
  var leaveTimer=null, removeTimer=null, voiceTimer=null;
  var voice=document.getElementById('mjVoice');
  var vBtn=document.getElementById('mjIntroVoice');
  var vTx=document.getElementById('mjVoiceTx');
  function setVoice(kind){
    if(vBtn){
      vBtn.classList.toggle('playing', kind==='playing');
      vBtn.classList.toggle('waiting', kind==='waiting');
    }
    if(vTx) vTx.textContent = kind==='playing' ? '丰川祥子 · 语音播放中' : kind==='waiting' ? '点击聆听祥子语音' : kind==='ended' ? '重播祥子语音' : '丰川祥子 · 开幕语音';
  }
  function unlock(){
    de.classList.add('mj-intro-leave');
    de.classList.remove('mj-intro-lock');
    setTimeout(function(){ de.classList.remove('mj-intro-leave'); }, 1150);
  }
  function stopVoice(){
    if(voice){ try{ voice.pause(); }catch(e){} }
    if(voiceTimer){ clearTimeout(voiceTimer); voiceTimer=null; }
  }
  function clearTimers(){
    if(leaveTimer){ clearTimeout(leaveTimer); leaveTimer=null; }
    if(removeTimer){ clearTimeout(removeTimer); removeTimer=null; }
  }
  function schedule(msFromIntro){
    if(done) return;
    if(leaveTimer) clearTimeout(leaveTimer);
    var elapsed = performance.now() - introStart;
    var wait = Math.max(320, msFromIntro - elapsed);
    leaveTimer = setTimeout(leave, wait);
  }
  function leave(){
    if(done) return; done=true; clearTimers(); stopVoice();
    if(voiceUsed){
      el.classList.add('mj-intro-leaving');
      unlock();
      removeTimer=setTimeout(function(){ if(el.parentNode) el.remove(); de.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play'); }, 840);
    }else{
      el.style.transition='opacity .3s ease, transform .3s ease';
      void el.offsetWidth;
      el.style.opacity='0'; el.style.transform='scale(1.03)';
      unlock();
      removeTimer=setTimeout(function(){ if(el.parentNode) el.remove(); de.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play'); }, 340);
    }
  }
  function playVoice(manual){
    if(done || !voice || mygoIntro) return;
    try{
      if(manual || voice.ended){ try{ voice.currentTime=0; }catch(e){} }
      var p = voice.play();
      if(p && p.then){
        p.then(function(){
          if(done) return;
          voiceUsed=true; setVoice('playing');
          var vd = (isFinite(voice.duration) && voice.duration>0) ? voice.duration : 5.28;
          schedule((performance.now()-introStart) + vd*1000 + 520);
        }).catch(function(){
          if(done || voiceUsed) return;
          setVoice('waiting');
        });
      }
    }catch(e){ if(!done && !voiceUsed) setVoice('waiting'); }
  }
  if(voice){
    voice.volume=0.92;
    voice.addEventListener('ended', function(){
      if(done) return;
      voiceUsed=true; setVoice('ended');
      schedule((performance.now()-introStart) + 520);
    });
  }
  if(vBtn) vBtn.addEventListener('click', function(ev){
    ev.stopPropagation();
    if(done) return;
    voiceUsed=true;
    playVoice(true);
  });
  function skip(){
    if(done) return; done=true; clearTimers(); stopVoice();
    try{ sessionStorage.setItem('xzIntroSeen','1'); }catch(e){}
    el.classList.remove('mj-intro-leaving');
    el.style.transition='opacity .28s ease, transform .28s ease';
    void el.offsetWidth; el.style.opacity='0'; el.style.transform='scale(1.03)';
    unlock();
    setTimeout(function(){ if(el.parentNode) el.remove(); de.classList.remove('mj-intro-lock','mj-intro-leave','mj-intro-play'); }, 320);
  }
  var btn=document.getElementById('mjIntroSkip');
  if(btn) btn.addEventListener('click', skip);
  function start(){
    if(done||started) return; started=true;
    requestAnimationFrame(function(){
      if(done) return;
      introStart=performance.now();
      de.classList.add('mj-intro-play');
      try{ sessionStorage.setItem('xzIntroSeen','1'); }catch(e){}
      schedule(4300);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
