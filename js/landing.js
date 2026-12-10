/**
 * SETH ATLAS — landing layer.
 *
 * One canonical data feed: assets/data/research.json. Everything this file renders is
 * derived from that file, so counts cannot drift from the atlas. app.js remains the
 * renderer for the archive sections beneath; this file does not touch its data.
 *
 * Live commit/update state is read from the GitHub API when reachable, and the UI says
 * "snapshot" when it is not. A failed fetch is never rendered as a success.
 */
(function(){
  "use strict";

  var REPO = "meistro57/seth-atlas";
  var DATA_URL = "assets/data/research.json";
  var INDEX_URL = "research/INDEX.md";

  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }

  var SECS = [
    ["thread-section", "01", "Current thread"],
    ["dashboard-section", "02", "Status overview"],
    ["engine", "03", "Reality engine"],
    ["aor-archive", "04", "Comparative entries"],
    ["mbp-archive", "04b", "Meta-Bridge Patterns"],
    ["timeline-section", "05", "Timeline"],
    ["models", "06", "Models"],
    ["gallery-section", "07", "Diagrams"],
    ["evidence", "08", "Evidence"],
    ["robbery", "09", "Robbery"],
    ["mystery", "10", "Mystery map"],
    ["questions-section", "11", "Open questions"],
    ["corrections-section", "12", "Corrections"]
  ];

  /* ---------------------------------------------------------------- data */
  function loadData(){
    return fetch(DATA_URL, {cache:"no-cache"}).then(function(r){
      if(!r.ok) throw new Error("data " + r.status);
      return r.json();
    });
  }

  var DATA = null;

  loadData().then(function(D){
    DATA = D;
    renderStats(D);
    renderAor(D);
    renderThread(D);
    renderPhases(D);
    renderArchiveStatus(D);
    document.documentElement.setAttribute("data-atlas-loaded","1");
  }).catch(function(){
    // Say it plainly rather than showing zeros that look like real counts.
    var hb = $("hb-state");
    if(hb) hb.textContent = "Data feed unavailable";
    var dot = $("hb-dot"); if(dot) dot.className = "qmu-dot off";
  });

  /* --------------------------------------------------------------- stats */
  function renderStats(D){
    var claims = (D.claims || []).length;
    var aor = (D.claims || []).filter(function(c){ return String(c.id).indexOf("aor-") === 0; }).length;
    var mbp = (D.claims || []).filter(function(c){ return String(c.id).indexOf("mbp-") === 0; }).length;
    var corr = (D.corrections || []).length;
    // Seth-thread questions only; the comparative thread question is counted in "st-aor".
    var sethOpen = (D.openQuestions || []).filter(function(q){
      return String(q.id).indexOf("aor-") !== 0 &&
             (q.status === "open" || q.status === "unexamined-in-source");
    }).length;
    var phases = (D.timeline || []).length;

    set("st-claims", claims);
    set("st-aor", aor);
    set("st-mbp", mbp);
    set("st-corr", corr);
    set("st-open", sethOpen);
    set("st-phases", phases);

    var meta = D.architectureOfReality || {};
    var upd = meta.added || "";
    var up = $("st-updated");
    if(up){
      up.textContent = upd || "—";
      if(!upd) up.setAttribute("data-empty","1");
    }
  }
  function set(id, v){
    var el = $(id);
    if(el){ el.textContent = v; el.removeAttribute("data-empty"); }
  }

  /* ------------------------------------------------------- current thread */
  function renderAor(D){
    var box = $("aor-cards");
    if(!box) return;
    var meta = D.architectureOfReality || {};
    var rows = (D.claims || []).filter(function(c){ return String(c.id).indexOf("aor-") === 0; });

    var cards = [
      {h:"What survives",
       p:"Autonomy is real but bounded by context width — a claim with a parameter, not a metaphysical priority thesis. Effective field theory says the same with an error budget.",
       tag:"aor-2 · source statement"},
      {h:"What does not",
       p:"Hierarchy recurs in the corpus's form, not its content. Six incompatible referents get counted as one \u201clevel\u201d. Published against our own hypothesis.",
       tag:"aor-8 · negative finding"},
      {h:"What is open",
       p:"Three incompatible answers to what bounds a relation — conceptual, ontological, energetic. No synthesis exists in the material examined.",
       tag:"aor-6 · our synthesis"},
      {h:"What is missing",
       p:"The primary ancient texts this thread needs are absent from the holdings reviewed: dependent origination, N\u0101g\u0101rjuna, I Ching, Heraclitus, the Vedic text.",
       tag:"aor-9 · scoped to a library, not to scholarship"}
    ];
    box.innerHTML = cards.map(function(c){
      return '<div class="qmu-aor-card"><h3>'+esc(c.h)+'</h3><p>'+esc(c.p)+'</p><div class="tag">'+esc(c.tag)+'</div></div>';
    }).join("");

    var status = $("aor-status");
    if(status){
      status.innerHTML =
        '<span class="qmu-pill internal">'+esc(meta.version ? meta.version.toUpperCase() : "r1")+'</span> '+
        '<span class="qmu-pill internal">'+(meta.status ? "internal — not independently audited" : "internal")+'</span> '+
        rows.length + " locator-tagged entries &middot; separate locator namespace from the Seth offsets";
    }
    var q = $("aor-question");
    if(q && meta.question) q.textContent = meta.question;
    var f = $("aor-falsifier");
    if(f && meta.falsifiable_form) f.textContent = meta.falsifiable_form;
  }

  /* ---------------------------------------------------------------- phases */
  function renderThread(D){
    var box = $("aor-thread");
    if(!box) return;
    var meta = D.architectureOfReality || {};
    var arts = meta.phase_artifacts || [];
    var labels = {
      "G089-004": ["Survey", "Hierarchy named constantly, explained almost never. The three-way hypothesis split (H1 levels exist, H2 levels interact, H3 properties are constituted by relation)."],
      "G089-005": ["The interaction as the unit", "Bohm's holonomy supplies the missing distinction: autonomy is real but bounded by context width."],
      "G089-006": ["Ancient antecedents", "Most of the famous ancient sources are absent from these holdings. Three incompatible answers to what bounds a relation."]
    };
    box.innerHTML = arts.map(function(a){
      var L = labels[a.id] || [a.title, ""];
      return '<div class="qmu-tstep done" data-n="'+esc(String(a.id).replace(/^G0*/,"").replace(/^/,''))+'">'+
        '<h4>'+esc(a.id)+' &middot; '+esc(L[0])+'</h4><p>'+esc(L[1])+'</p></div>';
    }).join("") +
    '<div class="qmu-tstep" data-n="4"><h4>Next</h4><p>The falsifiable form: name the context width at which decomposition into levels stops predicting. Not yet run.</p></div>';
  }

  /* --------------------------------------------------------------- phases */
  function renderPhases(D){
    var box = $("phase-rows");
    if(!box) return;
    var t = D.timeline || [];
    box.innerHTML = t.map(function(x){
      var n = typeof x.phase === "number" ? ("P" + x.phase) : String(x.phase);
      return '<div class="qmu-tstep" data-n="'+esc(n)+'"><h4>'+esc(x.title)+'</h4><p>'+esc(x.finding)+'</p></div>';
    }).join("");
  }

  /* --------------------------------------------------------------- archive */
  function renderArchiveStatus(D){
    var box = $("archive-status");
    if(!box) return;
    // Versions come from the archive index, which is markdown. We do not parse prose here;
    // we link it and state the audit position of the newest comparative version, which is
    // held in the data file. Anything not in the data file is not asserted.
    var meta = D.architectureOfReality || {};
    box.innerHTML =
      '<div class="qmu-aor-card"><h3>Comparative thread — AOR-1</h3>'+
      '<p>Verdict: <span class="qmu-pill internal">internal</span> self-reviewed against stored passages, not independently audited.</p>'+
      '<p class="qmu-desc">Added '+esc(meta.added||"—")+' &middot; <a href="'+esc(meta.tracking_issue||"https://github.com/"+REPO+"/issues/1")+'">tracking issue</a></p></div>'+
      '<div class="qmu-aor-card"><h3>Seth archive — MB-I … MB-ATLAS</h3>'+
      '<p>Version-bound to content hashes; verdicts are machine-readable fields, not prose. Unless marked otherwise, treat an unreviewed version as <em>internal</em>.</p>'+
      '<p class="qmu-desc"><a href="'+INDEX_URL+'">research/INDEX.md</a> — the source of truth for hashes and audit status.</p></div>';
  }

  /* --------------------------------------------------------------- rail */
  function wireRail(){
    var ol = $("rail-stops");
    if(ol){
      ol.innerHTML = SECS.map(function(s){
        return '<li><a class="stop" href="#'+s[0]+'"><span class="hx">'+s[1]+'</span><span>'+esc(s[2])+'</span></a></li>';
      }).join("");
    }
    var links = ol ? [].slice.call(ol.querySelectorAll("a.stop")) : [];
    var targets = links.map(function(a){ return document.getElementById(a.getAttribute("href").slice(1)); });

    function setActive(){
      var idx = 0;
      targets.forEach(function(t, i){ if(t && t.getBoundingClientRect().top < window.innerHeight * 0.42) idx = i; });
      links.forEach(function(a, i){ a.classList.toggle("active", i === idx); });
      var t = $("top-sec");
      if(t && SECS[idx]) t.textContent = SECS[idx][2].toUpperCase();
    }
    setActive();
    var raf = null;
    window.addEventListener("scroll", function(){
      if(raf) return;
      raf = requestAnimationFrame(function(){ raf = null; setActive(); });
    }, {passive:true});

    // Keep the existing header nav pointing at sections that still exist.
    var nav = document.querySelector("nav.main-nav");
    if(nav){
      [].slice.call(nav.querySelectorAll("a")).forEach(function(a){
        var id = a.getAttribute("href").slice(1);
        if(!document.getElementById(id)) a.style.display = "none";
      });
    }
  }

  /* ------------------------------------------------------- live status */
  function ago(iso){
    var s = (Date.now() - new Date(iso).getTime()) / 1000;
    if(!isFinite(s)) return "";
    if(s < 3600) return Math.max(1, Math.round(s/60)) + " min ago";
    if(s < 86400) return Math.round(s/3600) + " h ago";
    var d = Math.round(s/86400);
    return d === 1 ? "yesterday" : d + " days ago";
  }
  function shortSha(sha){ return String(sha||"").slice(0,7); }

  function liveStatus(){
    var hb = $("hb-state"), dot = $("hb-dot"), cm = $("hb-commit");
    fetch("https://api.github.com/repos/" + REPO + "/commits?per_page=1", {cache:"no-cache"})
      .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(function(list){
        var c = list && list[0];
        if(!c) throw new Error("empty");
        if(hb) hb.textContent = "Deployed build " + shortSha(c.sha) + " · " + ago(c.commit.author.date);
        if(dot) dot.className = "qmu-dot on";
        var flag = $("hb-flag");
        if(flag){ flag.textContent = "live"; flag.className = "qmu-flag live"; }
        if(cm){
          cm.innerHTML = '<a href="'+esc(c.html_url)+'" target="_blank" rel="noopener noreferrer">'+esc(shortSha(c.sha))+'</a> · '+esc(String(c.commit.message.split("\n")[0]).slice(0,72));
        }
      })
      .catch(function(){
        if(hb) hb.textContent = "Repo status unavailable — figures are a snapshot";
        if(dot) dot.className = "qmu-dot off";
        var flag = $("hb-flag");
        if(flag){ flag.textContent = "snapshot"; flag.className = "qmu-flag"; }
      });
  }

  function init(){
    wireRail();
    liveStatus();
    // The last date the data file itself claims, so "last update" is never guessed.
    var lu = $("last-updated");
    if(lu){
      fetch("https://api.github.com/repos/" + REPO + "/commits?path=assets/data/research.json&per_page=1", {cache:"no-cache"})
        .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
        .then(function(l){
          var c = l && l[0];
          lu.textContent = c ? (new Date(c.commit.author.date).toLocaleDateString([], {month:"short", day:"numeric", year:"numeric"})) : "unknown";
        })
        .catch(function(){ lu.textContent = "unknown"; });
    }
  }
  if(document.readyState === "loading"){ document.addEventListener("DOMContentLoaded", init); }
  else { init(); }
})();
