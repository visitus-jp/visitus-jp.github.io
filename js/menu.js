(function(){
  var h=document.querySelector('header');
  var b=document.querySelector('.menu-btn');
  if(!h||!b)return;
  b.addEventListener('click',function(){
    var open=h.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
    b.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  });
  h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open');b.setAttribute('aria-expanded','false');});});
})();
