(function(){
  var stage=document.getElementById('stage'), inner=document.getElementById('inner');
  var slides=[].slice.call(inner.querySelectorAll(':scope > .slide'));
  var titles=["Creatives built for the 10&#8209;minute cart.", "On quick commerce, the listing is the shelf, the salesperson and the ad.", "One studio for every SKU, every platform, every sale moment.", "Platform-native, spec-perfect, every time.", "The full listing stack, not just a pack shot.", "Every QComm creative, one roof.", "Six frames, one story.", "From SKU sheet to live listing, at QComm speed.", "The work, brand by brand.", "Americana", "Bonn", "La Americana Gourmet", "Nutrela Nutrition", "Mugdh Ghee", "Pansari", "Bonjour", "Tupperware", "Cookware to dairy to superfoods.", "Brand stores, built to sell.", "We also fill the cart.", "A QComm-native creative partner, built for scale.", "Your next listing could be live this week."], N=slides.length, cur=0;
  function fit(){
    var r=stage.getBoundingClientRect();
    if(!r.width||!r.height)return;
    var s=Math.min(r.width/1920,r.height/1080);
    var ox=(r.width-1920*s)/2, oy=(r.height-1080*s)/2;
    inner.style.transform='translate('+ox+'px,'+oy+'px) scale('+s+')';
  }
  var th=document.getElementById('thumbs');
  function go(i,push){
    i=Math.max(0,Math.min(N-1,i)); var prev=slides[cur];
    prev.classList.remove('active'); void slides[i].offsetWidth; slides[i].classList.add('active'); cur=i;
    document.getElementById('cur').textContent=i+1; document.getElementById('jump').value=i+1;
    [].forEach.call(document.querySelectorAll('.thumb'),function(t,k){t.classList.toggle('on',k===i);if(k===i){th.scrollTo({left:t.offsetLeft-th.clientWidth/2+96,behavior:'smooth'});}});
    document.title='Sociapa – E-commerce Portfolio · '+(i+1)+'. '+titles[i];
    if(push!==false) history.replaceState(null,'','#slide-'+(i+1));
  }
  function fromHash(){var m=location.hash.match(/slide-(\d+)/);return m?parseInt(m[1],10)-1:0;}
  // thumbnails
  
  slides.forEach(function(s,k){
    var b=document.createElement('button'); b.className='thumb'; b.setAttribute('aria-label','Slide '+(k+1)+': '+titles[k]);
    var mini=document.createElement('div'); mini.className='mini';
    var c=s.cloneNode(true); c.removeAttribute('id'); c.classList.remove('active');
    [].forEach.call(c.querySelectorAll('[id]'),function(e){e.removeAttribute('id');});
    [].forEach.call(c.querySelectorAll('img'),function(e){e.loading='lazy';});
    mini.appendChild(c); b.appendChild(mini);
    var no=document.createElement('span'); no.className='no'; no.textContent=k+1; b.appendChild(no);
    b.onclick=function(){go(k);}; th.appendChild(b);
  });
  document.getElementById('first').onclick=function(){go(0);};
  document.getElementById('last').onclick=function(){go(N-1);};
  document.getElementById('prev').onclick=document.getElementById('zp').onclick=function(){go(cur-1);};
  document.getElementById('next').onclick=document.getElementById('zn').onclick=function(){go(cur+1);};
  document.getElementById('jump').onchange=function(){go(parseInt(this.value,10)-1);};
  function toggleFs(){
    var fsEl=document.fullscreenElement||document.webkitFullscreenElement;
    if(fsEl){ if(document.exitFullscreen) document.exitFullscreen(); else if(document.webkitExitFullscreen) document.webkitExitFullscreen(); }
    else if(stage.requestFullscreen) stage.requestFullscreen();
    else if(stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
  }
  function onFsChange(){fit();requestAnimationFrame(fit);setTimeout(fit,80);}
  document.getElementById('fs').onclick=toggleFs;
  document.addEventListener('fullscreenchange',onFsChange);
  document.addEventListener('webkitfullscreenchange',onFsChange);
  document.addEventListener('keydown',function(e){
    if(e.target.tagName==='INPUT')return;
    if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();go(cur+1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(cur-1);}
    else if(e.key==='Home'){go(0);} else if(e.key==='End'){go(N-1);}
    else if(e.key==='f'||e.key==='F'){toggleFs();}
  });
  var x0=null; stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));x0=null;});
  window.addEventListener('resize',fit); window.addEventListener('hashchange',function(){go(fromHash(),false);});
  fit(); slides[0].classList.add('active'); go(fromHash(),false);
})();
