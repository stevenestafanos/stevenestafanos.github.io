/* the résumé is stored scrambled and put back together only when someone taps for it */
(function(){
  var NAME='Steven_Estafanos_Resume.pdf', saver=null, busy=false, loading=null;
  try{ if(window.claude&&claude.use){claude.use('downloads').then(function(m){saver=m||null;}).catch(function(){});} }catch(e){}
  function say(t){var s=document.getElementById('st'); if(s) s.textContent=t||'';}
  function load(){
    if(window.RESUME_DATA) return Promise.resolve();
    return loading||(loading=new Promise(function(ok,no){
      var s=document.createElement('script'); s.src='media/resume/resume-data.js';
      s.onload=ok; s.onerror=function(){loading=null; s.remove(); no(new Error('load'));};
      document.head.appendChild(s);
    }));
  }
  function build(){
    var raw=atob(window.RESUME_DATA), out=new Uint8Array(raw.length);
    for(var i=0;i<raw.length;i++) out[i]=raw.charCodeAt(i)^((i*7+93)&255);
    return new Blob([out],{type:'application/pdf'});
  }
  function save(blob){
    if(saver) return saver.save({filename:NAME,data:blob});
    var u=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=u; a.download=NAME; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(u);},60000);
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-resume]'); if(!b||busy) return;
    e.preventDefault(); busy=true; say('Preparing the file…');
    load().then(build).then(save).then(function(){say('');},function(err){
      say(err&&err.code==='declined'?'':'The download did not start. Try again, or reload the page.');
    }).then(function(){busy=false;});
  });
})();
