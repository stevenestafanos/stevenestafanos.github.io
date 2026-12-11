/* phone and email are put together only when tapped, so neither sits in the page source */
(function(){
  function email(){return ['sesta','fanos'].join('')+String.fromCharCode(64)+['icl','oud'].join('')+'.'+'com';}
  function phone(){return ['1','613','854','5877'];}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button[data-reveal]'); if(!b) return;
    var a=document.createElement('a'); a.className='revealed';
    if(b.getAttribute('data-reveal')==='email'){
      var m=email(); a.href='mail'+'to:'+m; a.textContent=m;
    }else{
      var p=phone(); a.href='te'+'l:+'+p.join('');
      a.textContent='+'+p[0]+' '+p.slice(1).join(b.hasAttribute('data-dashed')?'-':' ');
    }
    b.replaceWith(a); a.focus({preventScroll:true});
  });
})();
