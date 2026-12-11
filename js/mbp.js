/**
 * Meta-Bridge Patterns — comparative thread.
 * Entries with ids prefixed "mbp-" are non-Seth Meta-Bridge research. They carry a
 * collection + chunk_index locator and NEVER a Seth extraction offset. This is a third
 * namespace (mbp-*), distinct from both Seth claims (c1..c15, mb-*) and the AOR thread
 * (aor-*). Nothing here supports any Seth mechanism.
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
    var el = document.getElementById("mbp-entries"); if(!el) return;
    fetch(DATA_URL, {cache:"no-cache"}).then(function(r){ return r.json(); }).then(function(D){
      var rows = (D.claims||[]).filter(function(c){ return String(c.id).indexOf("mbp-")===0; });
      var meta = D.metaBridgePatterns || {};
      if(!rows.length){ el.innerHTML = '<div class="empty-slate">No Meta-Bridge Patterns entries.</div>'; return; }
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
      el.innerHTML = '<div class="empty-slate">Meta-Bridge Patterns entries unavailable. The rest of the atlas is unaffected.</div>';
    });
  }
  function renderStatus(){
    var el = document.getElementById("mbp-status"); if(!el) return;
    fetch(DATA_URL, {cache:"no-cache"}).then(function(r){ return r.json(); }).then(function(D){
      var meta = D.metaBridgePatterns || {};
      var rows = (D.claims||[]).filter(function(c){ return String(c.id).indexOf("mbp-")===0; });
      el.innerHTML =
        '<span class="qmu-pill internal">'+esc(meta.version ? meta.version.toUpperCase() : "r1")+'</span> '+
        '<span class="qmu-pill internal">internal &mdash; not independently audited</span> '+
        rows.length + " locator-tagged entries &middot; separate locator namespace from the Seth offsets";
    }).catch(function(){ el.innerHTML = '<span class="qmu-pill internal">unavailable</span>'; });
  }
  function renderMeta(){
    fetch(DATA_URL, {cache:"no-cache"}).then(function(r){ return r.json(); }).then(function(D){
      var meta = D.metaBridgePatterns || {};
      var q = document.getElementById("mbp-question");
      if(q && meta.question) q.textContent = meta.question;
      var f = document.getElementById("mbp-falsifier");
      if(f && meta.falsifiable_form) f.textContent = meta.falsifiable_form;
    }).catch(function(){});
  }
  function init(){
    render(); renderStatus(); renderMeta();
  }
  if(document.readyState === "loading"){ document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
