/*
  PATCH 3: the Dome — JS Branding Injection
  Wrap this in <script>...</script> and paste just before </body>

  What this does:
  - Replaces the Grafana logo everywhere with an animated radar canvas
  - Renames the app to "the Dome" in the sidebar
  - Adds "RISK · INTELLIGENCE" footer with a pulse dot to the sidebar
  - Adds "Powered by Yourfintech" link on the login page
  - Hides "Latest from the blog" in the profile dropdown
  - Survives sidebar open/close (React remounts) via MutationObserver
*/

(function(){
  var FOOTER_ID='dome-risk-footer', KFID='dome-pulse-kf';

  /* Animated radar canvas ─────────────────────────────────── */
  function startRadar(cv){
    var ctx=cv.getContext('2d');
    var W=cv.width, H=cv.height, cx=W/2, cy=H-4;
    var rings=[{r:42,c:'#4a5be0'},{r:30,c:'#8aa6ee'},{r:18,c:'#6fd5c0'}];
    var blips=[{ang:3.75,rad:33},{ang:4.95,rad:20},{ang:5.55,rad:36}];
    var t0=performance.now(), raf;
    function frame(now){
      var t=(now-t0)/1000;
      ctx.clearRect(0,0,W,H);
      ctx.lineCap='round';
      rings.forEach(function(rg){
        ctx.beginPath(); ctx.arc(cx,cy,rg.r,Math.PI,2*Math.PI);
        ctx.strokeStyle=rg.c; ctx.lineWidth=3.2; ctx.globalAlpha=1; ctx.stroke();
      });
      var p=0.5-0.5*Math.cos(t*1.3);
      var ang=Math.PI+p*Math.PI;
      var dir=Math.sin(t*1.3)>=0?1:-1;
      for(var i=0;i<9;i++){
        var a=ang-dir*(i*0.055);
        ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*42,cy+Math.sin(a)*42);
        ctx.strokeStyle='#2fd39a'; ctx.globalAlpha=0.11*(1-i/9); ctx.lineWidth=2.4; ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(ang)*42,cy+Math.sin(ang)*42);
      ctx.strokeStyle='#4fe6b4'; ctx.globalAlpha=0.95; ctx.lineWidth=1.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx,cy,1.7,0,7); ctx.fillStyle='#8fe8cf'; ctx.globalAlpha=1; ctx.fill();
      blips.forEach(function(b){
        var ping=Math.max(0,1-Math.abs(ang-b.ang)/0.45);
        var x=cx+Math.cos(b.ang)*b.rad, y=cy+Math.sin(b.ang)*b.rad;
        ctx.beginPath(); ctx.arc(x,y,1.4+ping*1.8,0,7);
        ctx.fillStyle='#4fe6b4'; ctx.globalAlpha=0.22+ping*0.78; ctx.fill();
      });
      ctx.globalAlpha=1;
      raf=requestAnimationFrame(frame);
    }
    raf=requestAnimationFrame(frame);
    cv._stopRadar=function(){cancelAnimationFrame(raf);};
  }

  /* Replace Grafana logo img with animated canvas ──────────── */
  function patchLogoImg(img){
    if(img.parentElement.querySelector('canvas[data-dome]')) return;
    var isLogin=window.location.pathname==='/login';
    var dispW=isLogin?96:32, dispH=isLogin?57:19;  /* 3x bigger on login page */
    var cv=document.createElement('canvas');
    cv.width=88; cv.height=52;
    cv.style.cssText='width:'+dispW+'px;height:'+dispH+'px;flex-shrink:0;display:block';
    cv.setAttribute('data-dome','radar');
    img.parentElement.insertBefore(cv,img);
    img.style.display='none';
    startRadar(cv);
  }

  /* Main branding function — runs on every DOM change ─────── */
  function applyBranding(){

    /* 1. Replace all Grafana icon imgs with animated radar */
    var imgs=document.querySelectorAll('img[src*="grafana_icon"]');
    for(var i=0;i<imgs.length;i++) patchLogoImg(imgs[i]);

    /* 2. Login page: "Powered by Yourfintech" link at bottom center */
    if(window.location.pathname==='/login' && !document.getElementById('dome-yft-footer')){
      var yftEl=document.createElement('div');
      yftEl.id='dome-yft-footer';
      yftEl.style.cssText='position:fixed;bottom:24px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:8px;pointer-events:auto;z-index:200';
      yftEl.innerHTML=
        '<span style="font:400 11px \'IBM Plex Sans\',sans-serif;color:rgba(255,255,255,0.4);letter-spacing:.5px">Powered by</span>'
        +'<a href="https://yourfintech.com/" target="_blank" rel="noopener" style="display:flex;align-items:center;opacity:0.7;transition:opacity .2s" onmouseover="this.style.opacity=\'1\'" onmouseout="this.style.opacity=\'0.7\'"><img src="https://yourfintech.com/landing/img/logo.svg" alt="Yourfintech" style="height:20px;width:auto" /></a>';
      document.body.appendChild(yftEl);
    }

    var sidebar=document.querySelector('[data-testid="data-testid navigation mega-menu"]');
    if(!sidebar) return;

    /* 3. Brand text: "the Dome" in Space Grotesk two-tone */
    var cv2=sidebar.querySelector('canvas[data-dome]');
    var brandSpan=cv2 && cv2.parentElement && cv2.parentElement.nextElementSibling;
    if(brandSpan && brandSpan.tagName==='SPAN' && !brandSpan.querySelector('[data-dome-text]')){
      brandSpan.innerHTML='<span data-dome-text="1" style="font:400 17px \'Space Grotesk\',sans-serif;color:#8f97a9">the </span><span style="font:700 17px \'Space Grotesk\',sans-serif;color:#eef1f6">Dome</span>';
      brandSpan.style.cssText='display:flex;align-items:baseline;gap:1px;letter-spacing:-.3px';
    }

    /* 4. Hide "Latest from the blog" in profile dropdown */
    document.querySelectorAll('button,a').forEach(function(el){
      if(el.textContent.trim()==='Latest from the blog') el.style.display='none';
    });

    /* 5. RISK · INTELLIGENCE footer with pulse dot at sidebar bottom */
    if(!document.getElementById(FOOTER_ID)){
      if(!document.getElementById(KFID)){
        var kf=document.createElement('style');
        kf.id=KFID;
        kf.textContent='@keyframes dome-pulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.8);opacity:0}}';
        document.head.appendChild(kf);
      }
      var footer=document.createElement('div');
      footer.id=FOOTER_ID;
      footer.style.cssText='flex-shrink:0;padding:12px 0;border-top:1px solid #191d29;display:flex;align-items:center;justify-content:center;gap:14px';
      footer.innerHTML=
        '<span style="position:relative;width:9px;height:9px;flex-shrink:0;display:inline-block;vertical-align:middle">'
        +'<span style="position:absolute;top:0;left:0;right:0;bottom:0;border-radius:50%;background:#2fd39a"></span>'
        +'<span style="position:absolute;top:0;left:0;right:0;bottom:0;border-radius:50%;border:1px solid #2fd39a;animation:dome-pulse 2s ease-out infinite;transform-origin:50% 50%"></span>'
        +'</span>'
        +'<span style="font:500 9.5px \'IBM Plex Mono\',monospace;letter-spacing:2px;color:#5c6376">RISK &middot; INTELLIGENCE</span>';
      sidebar.appendChild(footer);
    }
  }

  /* MutationObserver: re-apply branding on every React DOM update */
  var rafId;
  var obs=new MutationObserver(function(muts){
    var skip=muts.every(function(m){
      var t=m.target;
      return t.id===FOOTER_ID || (t.closest && t.closest('#'+FOOTER_ID));
    });
    if(skip) return;
    cancelAnimationFrame(rafId);
    rafId=requestAnimationFrame(applyBranding);
  });

  /* Sidebar toggle: start polling the moment the button is clicked */
  document.addEventListener('click',function(e){
    var btn=e.target.closest('#mega-menu-toggle,#dock-menu-button,[aria-label="Main menu"]');
    if(!btn) return;
    var tries=0;
    function poll(){ applyBranding(); if(++tries<12) setTimeout(poll,50); }
    setTimeout(poll,50);
  },true);

  function init(){
    applyBranding();
    obs.observe(document.body,{childList:true,subtree:true});
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',function(){ setTimeout(init,400); });
  } else {
    setTimeout(init,400);
  }
})();
