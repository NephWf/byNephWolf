(function(){
  var lb=document.getElementById('lb');if(!lb)return;var img=lb.querySelector('img');
  function close(){lb.hidden=true;img.removeAttribute('src');}
  document.querySelectorAll('.shot-btn').forEach(function(b){b.addEventListener('click',function(){img.src=b.getAttribute('data-full');img.alt=b.querySelector('img').alt;lb.hidden=false;});});
  lb.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});
})();
