
(function(){
  var root = document.documentElement;

  function setLang(val){
    if(val !== 'en') val = 'pt';
    root.dataset.lang = val;
    root.lang = (val === 'pt' ? 'pt-BR' : 'en');
    try{ localStorage.setItem('lang', val); }catch(e){}
    document.querySelectorAll('[data-group="lang"] button').forEach(function(b){
      b.classList.toggle('active', b.dataset.value === val);
    });
    if(window.refreshLastUpdated) window.refreshLastUpdated();
  }

  setLang(root.dataset.lang);

  document.querySelectorAll('[data-group="lang"]').forEach(function(group){
    group.addEventListener('click', function(e){
      var btn = e.target.closest('button');
      if(btn) setLang(btn.dataset.value);
    });
  });
})();

(function(){
  var REPO      = 'AlanProfeta/AlanProfeta.github.io';
  var CACHE_KEY = 'lastPushedAt';
  var CACHE_TTL = 6 * 60 * 60 * 1000; // 6 horas
  var pushedAt  = null;

  function readCache(){
    try{
      var o = JSON.parse(localStorage.getItem(CACHE_KEY));
      if(o && o.pushedAt && (Date.now() - o.at) < CACHE_TTL) return o.pushedAt;
    }catch(e){}
    return null;
  }

  function writeCache(pushedAt){
    try{
      localStorage.setItem(CACHE_KEY, JSON.stringify({pushedAt:pushedAt, at:Date.now()}));
    }catch(e){}
  }

  function render(iso){
    if(iso) pushedAt = iso;
    iso = iso || pushedAt;
    if(!iso) return;
    var d = new Date(iso);
    if(isNaN(d.getTime())) return;
    document.querySelectorAll('[data-last-updated]').forEach(function(el){
      var locale = el.getAttribute('data-last-updated') === 'en' ? 'en-US' : 'pt-BR';
      try{
        el.textContent = new Intl.DateTimeFormat(locale, {
          day:'numeric', month:'long', year:'numeric', timeZone:'UTC'
        }).format(d);
      }catch(e){}
    });
  }

  window.refreshLastUpdated = function(){ render(); };

  var hit = readCache();
  if(hit){ render(hit); return; }
  if(!window.fetch) return;

  fetch('https://api.github.com/repos/' + REPO, {
    headers: {'Accept':'application/vnd.github+json'}
  })
    .then(function(r){ return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function(data){
      if(!data || !data.pushed_at) return;
      render(data.pushed_at);
      writeCache(data.pushed_at);
    })
    .catch(function(){ });
})();
