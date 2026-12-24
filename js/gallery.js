(function(){
  var btns=document.querySelectorAll('.zoom[data-gallery]');
  if(!btns.length)return;
  var box=document.createElement('div');box.className='lb';box.hidden=true;
  box.innerHTML='<div class="lb-in"><button class="lb-x" aria-label="閉じる">×</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-p" aria-label="前へ">‹</button><button class="lb-n" aria-label="次へ">›</button><div class="lb-dots"></div><p class="lb-note">※写真は見本です。木は一枚ごとに色味・木目が異なり、画面によっても見え方が変わります。</p></div>';
  document.body.appendChild(box);
  var img=box.querySelector('img'),cap=box.querySelector('figcaption'),dots=box.querySelector('.lb-dots'),list=[],i=0,title='';
  function show(k){i=(k+list.length)%list.length;img.src=list[i].src;img.alt=title+' '+list[i].t;cap.textContent=title+'：'+list[i].t+(list.length>1?'（'+(i+1)+'／'+list.length+'）':'');
    [].forEach.call(dots.children,function(d,j){d.className=j===i?'on':''});}
  function open(b){list=JSON.parse(b.getAttribute('data-gallery'));title=b.getAttribute('data-title')||'';dots.innerHTML='';
    list.forEach(function(it,j){var d=document.createElement('button');d.textContent=it.t;d.onclick=function(){show(j)};dots.appendChild(d)});
    var one=list.length<2;box.querySelector('.lb-p').style.display=one?'none':'';box.querySelector('.lb-n').style.display=one?'none':'';dots.style.display=one?'none':'';box.hidden=false;document.body.style.overflow='hidden';show(0);box.querySelector('.lb-x').focus();}
  function close(){box.hidden=true;document.body.style.overflow='';}
  [].forEach.call(btns,function(b){b.addEventListener('click',function(){open(b)})});
  box.querySelector('.lb-x').onclick=close;box.querySelector('.lb-p').onclick=function(){show(i-1)};box.querySelector('.lb-n').onclick=function(){show(i+1)};
  box.addEventListener('click',function(e){if(e.target===box)close()});
  document.addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  var sx=null;img.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  img.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));sx=null});
})();
