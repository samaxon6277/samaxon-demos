
(function(){
  var MANIFEST = {"emerald-aurelia": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/emerald-aurelia/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/emerald-aurelia/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/emerald-aurelia/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/emerald-aurelia/assets-b64/public/photos/photo-4.jpg.b64"]}, "atelier-noir": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/atelier-noir/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/atelier-noir/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/atelier-noir/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/atelier-noir/assets-b64/public/photos/photo-4.jpg.b64"]}, "orbitwatch": {"earth-texture.webp": ["/samaxon-demos/cinematic/orbitwatch/assets-b64/public/earth-texture.webp.b64"]}, "embergrid": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/embergrid/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/embergrid/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/embergrid/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/embergrid/assets-b64/public/photos/photo-4.jpg.b64"]}, "hydrapulse": {"exploded.webp": ["/samaxon-demos/cinematic/hydrapulse/assets-b64/public/exploded.webp.b64"], "photos/photo-1.jpg": ["/samaxon-demos/cinematic/hydrapulse/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/hydrapulse/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/hydrapulse/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/hydrapulse/assets-b64/public/photos/photo-4.jpg.b64"]}, "vow-and-light": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/vow-and-light/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/vow-and-light/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/vow-and-light/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/vow-and-light/assets-b64/public/photos/photo-4.jpg.b64"]}, "aureya": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/aureya/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/aureya/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/aureya/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/aureya/assets-b64/public/photos/photo-4.jpg.b64"]}, "aarohan-classes": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/aarohan-classes/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/aarohan-classes/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/aarohan-classes/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/aarohan-classes/assets-b64/public/photos/photo-4.jpg.b64"]}, "lumara": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/lumara/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/lumara/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/lumara/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/lumara/assets-b64/public/photos/photo-4.jpg.b64"]}, "aegis-vpn": {"earth-texture.webp": ["/samaxon-demos/cinematic/aegis-vpn/assets-b64/public/earth-texture.webp.b64"], "photos/photo-1.jpg": ["/samaxon-demos/cinematic/aegis-vpn/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/aegis-vpn/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/aegis-vpn/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/aegis-vpn/assets-b64/public/photos/photo-4.jpg.b64"]}, "rewind": {"photos/photo-1.jpg": ["/samaxon-demos/cinematic/rewind/assets-b64/public/photos/photo-1.jpg.b64"], "photos/photo-2.jpg": ["/samaxon-demos/cinematic/rewind/assets-b64/public/photos/photo-2.jpg.b64"], "photos/photo-3.jpg": ["/samaxon-demos/cinematic/rewind/assets-b64/public/photos/photo-3.jpg.b64"], "photos/photo-4.jpg": ["/samaxon-demos/cinematic/rewind/assets-b64/public/photos/photo-4.jpg.b64"]}};
  var parts = location.pathname.split('/').filter(Boolean);
  var slug = parts[1] || '';
  var assets = MANIFEST[slug] || {};
  var cache = {};
  var MIME = {mp4:'video/mp4',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'};
  function assetKey(url){
    if(!url || typeof url !== 'string') return null;
    var m = url.match(new RegExp('/samaxon-demos/'+slug+'/((?:film|stills|photos)/[^?#]+|[a-z0-9-]+\\.(?:webp|jpg|jpeg|png|mp4))'));
    return m && assets[m[1]] ? m[1] : null;
  }
  function loadBlob(key){
    if(cache[key]) return cache[key];
    cache[key] = (async function(){
      var texts = [];
      for(var i=0;i<assets[key].length;i++){
        var r = await fetch(assets[key][i]);
        texts.push((await r.text()).trim());
      }
      var b64 = texts.join('');
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for(var j=0;j<bin.length;j++) bytes[j]=bin.charCodeAt(j);
      var ext = key.split('.').pop();
      return URL.createObjectURL(new Blob([bytes],{type:MIME[ext]||'application/octet-stream'}));
    })();
    return cache[key];
  }
  function fixEl(el){
    if(!el || el.dataset && el.dataset.assetFixed) return;
    var done=false;
    ['src','poster'].forEach(function(attr){
      var v = el.getAttribute && el.getAttribute(attr);
      var key = assetKey(v);
      if(key){ done=true; loadBlob(key).then(function(u){ el.setAttribute(attr,u); if(el.tagName==='VIDEO'){ el.load(); var p=el.play&&el.play(); if(p&&p.catch)p.catch(function(){}); } }); }
    });
    if(done && el.dataset) el.dataset.assetFixed='1';
  }
  function scan(root){
    (root.querySelectorAll?root.querySelectorAll('video,img'):[]).forEach(fixEl);
  }
  // intercept detached img (three.js TextureLoader) and video src sets
  try{
    var imgDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
    Object.defineProperty(HTMLImageElement.prototype,'src',{
      get:function(){return imgDesc.get.call(this);},
      set:function(v){ var key=assetKey(v); var self=this;
        if(key){ loadBlob(key).then(function(u){ imgDesc.set.call(self,u); }); }
        else imgDesc.set.call(this,v); }
    });
  }catch(e){}
  var origFetch = window.fetch;
  window.fetch = function(input, init){
    var url = typeof input==='string'?input:(input&&input.url);
    var key = assetKey(url);
    if(key){ return loadBlob(key).then(function(u){ return origFetch(u, init); }); }
    return origFetch.apply(this, arguments);
  };
  // CSS background overrides
  var BG = {
    'emerald-aurelia': [['.page-hero','photos/photo-2.jpg'],['.cta-band','photos/photo-4.jpg'],['.film-sticky::before','photos/photo-1.jpg']],
    'embergrid': [['.cta-band::before','photos/photo-1.jpg']]
  };
  (BG[slug]||[]).forEach(function(pair){
    if(assets[pair[1]]) loadBlob(pair[1]).then(function(u){
      var st=document.createElement('style');
      st.textContent = pair[0]+'{background-image:url('+u+') !important}';
      document.head.appendChild(st);
    });
  });
  function init(){
    scan(document);
    new MutationObserver(function(muts){
      muts.forEach(function(m){
        if(m.type==='attributes') fixEl(m.target);
        m.addedNodes.forEach(function(n){ if(n.nodeType===1){ fixEl(n); scan(n); } });
      });
    }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','poster']});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
