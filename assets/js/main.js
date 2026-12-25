(function(){
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  var bar=$('#bar'), prog=$('#bar') && $('#bar').querySelector('#bar');
  var pbar=document.getElementById('progBar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(pbar) pbar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
    if(bar) bar.classList.toggle('on', scrollY>8);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=$('.hero__h');
  if(h1) requestAnimationFrame(function(){ h1.classList.add('in'); });

  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){ rev.forEach(function(e){e.classList.add('in')}); }
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.1});
    rev.forEach(function(e){ io.observe(e); });
  }

  $$('.idx__item').forEach(function(item){
    var btn=$('.idx__row',item);
    btn.addEventListener('click',function(){
      var open=item.classList.contains('open');
      $$('.idx__item').forEach(function(o){ o.classList.remove('open'); var b=$('.idx__row',o); if(b) b.setAttribute('aria-expanded','false'); });
      if(!open){ item.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
    });
  });

  var acu=$('#acuity'), range=$('#range');
  if(acu&&range){
    var set=function(v){ acu.style.setProperty('--p',v); };
    range.addEventListener('input',function(){ set(range.value); });
    set(range.value);
  }

  var fine=matchMedia('(pointer: fine)').matches;
  if(fine&&!reduce){
    $$('.btn').forEach(function(b){
      b.addEventListener('mousemove',function(e){
        var r=b.getBoundingClientRect();
        b.style.transform='translate('+(((e.clientX-r.left-r.width/2)/r.width)*4).toFixed(2)+'px,'+(((e.clientY-r.top-r.height/2)/r.height)*4).toFixed(2)+'px)';
      });
      b.addEventListener('mouseleave',function(){ b.style.transform=''; });
    });
  }

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2) return;
      var t=document.querySelector(id); if(!t) return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-80,behavior:reduce?'auto':'smooth'});
    });
  });
})();
