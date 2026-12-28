(function(){
  var root=document.documentElement,ms=[].slice.call(document.querySelectorAll('.member')),hero=document.querySelector('.hero'),tick=false;
  function frame(){
    var vh=innerHeight;
    root.style.setProperty('--sy',Math.min(scrollY,vh));
    ms.forEach(function(m){
      var r=m.getBoundingClientRect(),p=((r.top+r.height/2)-vh/2)/(vh*.75);
      p=Math.max(-1,Math.min(1,p));
      m.style.setProperty('--p',p.toFixed(3));
      m.style.setProperty('--a',Math.abs(p).toFixed(3));
    });
    tick=false;
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();

  hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect();
    hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));
    hero.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));
  });
  document.querySelectorAll('.pic').forEach(function(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--tx',(((e.clientX-r.left)/r.width-.5)*2).toFixed(3));
      el.style.setProperty('--ty',(((e.clientY-r.top)/r.height-.5)*2).toFixed(3));
    });
    el.addEventListener('pointerleave',function(){el.style.setProperty('--tx',0);el.style.setProperty('--ty',0)});
  });

  var btn=document.querySelector('.menu'),ul=document.getElementById('links');
  btn.addEventListener('click',function(){var o=ul.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  ul.addEventListener('click',function(){ul.classList.remove('open');btn.setAttribute('aria-expanded',false)});

  var links=[].slice.call(document.querySelectorAll('.links a'));
  var secs=[['home',0],['team',2]];
  addEventListener('scroll',function(){
    var t=document.getElementById('team').getBoundingClientRect().top;
    links.forEach(function(a){a.classList.remove('on')});
    links[t<innerHeight*.5?2:0].classList.add('on');
  },{passive:true});
})();
