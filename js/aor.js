/**
 * Architecture of Reality — comparative thread.
 * Entries with ids prefixed "aor-" are non-Seth comparative research. They carry a
 * collection + chunk_index locator and NEVER a Seth extraction offset.
 */
(function(){
  "use strict";
  var DATA_URL = "assets/data/research.json";
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
  function pill(i){
    var k = String(i||"inferred").toLowerCase();
    return '<span class="pill '+k+'">'+esc(i||k)+'</span>';
  }
  function locator(c){
    if(c.collection){
      var idx = (c.chunk_index==null) ? "collection-level" : ("chunk "+esc(c.chunk_index));
      var src = (c.chunk_sources||[]).join(", ");
      return '<span class="offset mono">'+esc(c.collection)+' &middot; '+idx+'</span>'+(src?' <span class="mono">('+esc(src)+')</span>':"");
    }
    return '<span class="mono">no corpus locator &mdash; '+esc(c.locator_scope||"external")+'</span>';
  }
  function render(){
    var el = document.getElementById("aor-entries"); if(!el) return;
    fetch(DATA_URL, {cache:"no-cache"}).then(function(r){ return r.json(); }).then(function(D){
      var rows = (D.claims||[]).filter(function(c){ return String(c.id).indexOf("aor-")===0; });
      var meta = D.architectureOfReality || {};
      if(!rows.length){ el.innerHTML = '<div class="empty-slate">No comparative entries.</div>'; return; }
      var head = meta.question ? '<div class="callout">Working question: '+esc(meta.question)+'</div>' : "";
      var body = rows.map(function(c){
        return '<div class="card"><div class="meta">'+esc(c.id)+' &middot; phase '+esc(c.phase)+' &middot; confidence '+esc(c.confidence)+'</div>'+
          '<h3>'+pill(c.interpretation)+' '+esc(c.claim)+'</h3>'+
          '<p>'+esc(c.text)+'</p>'+
          '<div class="meta">locator: '+locator(c)+'</div>'+
          '<div class="meta">standing: '+esc(c.standing||"")+'</div></div>';
      }).join("");
      el.innerHTML = head + '<div class="grid cols-2">' + body + '</div>';
    }).catch(function(){
      el.innerHTML = '<div class="empty-slate">Comparative entries unavailable. The rest of the atlas is unaffected.</div>';
    });
  }
  if(document.readyState === "loading"){ document.addEventListener("DOMContentLoaded", render); } else { render(); }
})();
