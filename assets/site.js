/* utkarshs.com: small enhancements. Every page reads and works without this file. */
"use strict";
(function(){
  document.documentElement.classList.add("js");
  // The old site stored a "30 sec / 5 min" reading mode that hid content. Drop it.
  try { localStorage.removeItem("readmode"); } catch(e){}

  function $(s, r){ return (r || document).querySelector(s); }

  /* ---- analytics: which links get used. No personal data. ---- */
  document.addEventListener("click", function(e){
    var el = e.target.closest("[data-track]");
    if(el && typeof window.gtag === "function") gtag("event", el.getAttribute("data-track"), { item: el.getAttribute("data-item") || "", page_path: location.pathname });
  });

  /* ---- copy the email address ---- */
  document.querySelectorAll("[data-copy]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var label = btn.textContent, text = btn.getAttribute("data-copy");
      function done(msg){ btn.textContent = msg; $("#copy-status").textContent = msg; setTimeout(function(){ btn.textContent = label; }, 2000); }
      if(navigator.clipboard) navigator.clipboard.writeText(text).then(function(){ done("Copied"); }, function(){ done("Select the address to copy it"); });
      else done("Select the address to copy it");
    });
  });

  /* ---- release gate: the switch itself is CSS; this announces the result ---- */
  var gate = $("#gate-status");
  if(gate) document.querySelectorAll('input[name="gate"]').forEach(function(r){
    r.addEventListener("change", function(){
      gate.textContent = r.value === "avg"
        ? "Overall score only. Decision: pass."
        : "Overall score and each language. Decision: release blocked, because German fell 8 points and the policy allows 2.";
      if(typeof window.gtag === "function") gtag("event", "gate_compare", { item: r.value });
    });
  });

  /* ---- approval simulation ---- */
  var form = $("#approval");
  if(form){
    var out = $("#approval-out"), boxes = Array.prototype.slice.call(form.querySelectorAll("input[type=checkbox]"));
    var lock = function(on){ boxes.concat(Array.prototype.slice.call(form.querySelectorAll("[data-act=apply],[data-act=hold]"))).forEach(function(x){ x.disabled = on; }); $("[data-act=reset]", form).hidden = !on; };
    var show = function(cls, title, lines, why){
      out.className = "out " + cls;
      out.textContent = "";
      var h = document.createElement("p"), b = document.createElement("b"); b.textContent = title; h.appendChild(b); out.appendChild(h);
      if(lines.length){ var ul = document.createElement("ul"); lines.forEach(function(t){ var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); }); out.appendChild(ul); }
      var p = document.createElement("p"); p.textContent = why; out.appendChild(p);
    };
    form.addEventListener("submit", function(e){ e.preventDefault(); });
    form.addEventListener("click", function(e){
      var act = e.target.getAttribute("data-act");
      if(!act) return;
      if(act === "reset"){ boxes.forEach(function(b){ b.checked = false; }); lock(false); out.textContent = ""; out.className = "out"; boxes[0].focus(); return; }
      var names = boxes.map(function(b){ return b.getAttribute("data-name"); });
      if(act === "hold"){
        lock(true);
        show("", "Held. Nothing changed.", names.map(function(n){ return n + ": still Normal"; }),
          "The request goes back with your question attached. Holding costs time, and it's the right call when you can't tell what was meant.");
      } else {
        var picked = boxes.filter(function(b){ return b.checked; });
        if(!picked.length){ show("", "Nothing is selected.", [], "Tick the changes you want, or hold the whole request."); return; }
        lock(true);
        var refund = boxes[2].checked;
        show(refund ? "bad" : "good", picked.length + (picked.length === 1 ? " change applied." : " changes applied."),
          boxes.map(function(b, i){ return names[i] + (b.checked ? ": now High" : ": still Normal, not approved"); }),
          refund ? "The request was about checkout tests. The refund test is in another suite, so its priority changed without anyone asking for it. The approval step ran, and it didn't help."
            : picked.length === 2 ? "The refund test stays at Normal because you left it out. The agent proposed it, but the request only covered checkout tests, and only approved changes are written."
            : "Only what you ticked was written. The other checkout test was in scope too, so the request is half done, which is easy to see and easy to finish.");
      }
      var again = $("[data-act=reset]", form); if(!again.hidden) again.focus();
      if(typeof window.gtag === "function") gtag("event", "approval_demo", { item: act });
    });
  }

  /* ---- a link to an earlier job opens it ---- */
  function reveal(){
    var id = decodeURIComponent(location.hash.slice(1)), el = id && document.getElementById(id);
    if(el && el.tagName === "DETAILS"){ el.open = true; el.scrollIntoView(); }
  }
  window.addEventListener("hashchange", reveal); reveal();
})();
