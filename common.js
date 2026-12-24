// Shared by vote.html and admin.html. No outside libraries, no Google services.
var EV = (function(){
  var C = window.EV_CONFIG || {};
  var ready = /^https?:\/\//.test(C.url||'') && !/PASTE/.test(C.key||'PASTE');
  function rpc(fn, body){
    if(!ready) return Promise.reject(new Error('Setup not finished: add your Supabase details to config.js'));
    var h = {'Content-Type':'application/json', apikey:C.key};
    if(C.key.indexOf('eyJ')===0) h.Authorization = 'Bearer '+C.key;
    return fetch(C.url.replace(/\/+$/,'')+'/rest/v1/rpc/'+fn, {method:'POST', headers:h, body:JSON.stringify(body||{})})
      .then(function(r){return r.json().then(function(j){ if(!r.ok) throw new Error(j.message||'Something went wrong'); return j })},
            function(){ throw new Error('No connection. Check your signal and try again.') });
  }
  // Builds elements with text only, so typed names can never inject code.
  function el(tag, attrs){
    var e=document.createElement(tag), i, k;
    for(k in (attrs||{})){ if(k==='text') e.textContent=attrs[k]; else if(k.slice(0,2)==='on') e[k]=attrs[k];
      else if(attrs[k]!==false && attrs[k]!=null) e.setAttribute(k, attrs[k]===true?'':attrs[k]) }
    for(i=2;i<arguments.length;i++) if(arguments[i]) e.append(arguments[i]);
    return e;
  }
  var t;
  function toast(msg, bad){
    var d=document.getElementById('toast'); d.textContent=msg; d.className='toast on'+(bad?' bad':'');
    clearTimeout(t); t=setTimeout(function(){d.className='toast'}, bad?4500:2600);
  }
  return {ready:ready, rpc:rpc, el:el, toast:toast};
})();
