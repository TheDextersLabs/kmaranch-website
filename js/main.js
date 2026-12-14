/* KMA RANCH — shared page behavior. No libraries needed. */
(function () {
  "use strict";
  var KMA = window.KMA || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var STATUS = { now: "Available now", limited: "Limited batch", soon: "Coming soon" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---- Mobile menu ---- */
  var menuBtn = $(".menu-btn"), nav = $("#site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---- Mark the current page in the menu ---- */
  var here = location.pathname.split("/").pop() || "index.html";
  $$(".nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });

  /* ---- Footer year ---- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- Photos: drop a file in /images with the name in data-img and it
          replaces the placeholder. Until then the placeholder shows. ---- */
  $$("[data-img]").forEach(function (el) {
    var src = el.getAttribute("data-img");
    var img = new Image();
    img.onload = function () {
      el.style.backgroundImage = "url('" + src + "')";
      el.classList.add("has-img");
    };
    img.src = src;
  });

  /* ---- Preview bar: show or hide the AI image prompts ---- */
  var promptBtn = $("[data-toggle-prompts]");
  if (promptBtn) {
    promptBtn.addEventListener("click", function () {
      var on = document.body.classList.toggle("show-prompts");
      promptBtn.textContent = on ? "Hide image prompts" : "Show image prompts";
    });
  }

  /* ---- On the Ranch Today board ---- */
  var board = $("[data-board]");
  if (board && KMA.today) {
    var updated = $("[data-updated]");
    if (updated && KMA.updated) updated.textContent = KMA.updated;
    ["now", "limited", "soon"].forEach(function (status) {
      var list = $("[data-board-list='" + status + "']", board);
      if (!list) return;
      list.innerHTML = KMA.today.filter(function (i) { return i.status === status; }).map(function (i) {
        var href = i.link || "store.html";
        var action = status === "soon" ? "Notify me" : "Reserve";
        if (status === "soon" && !i.link) href = "journal.html#alerts";
        return '<li><div><span class="board__name">' + esc(i.name) + '</span><span class="board__detail">' +
          esc(i.detail) + '</span></div><a href="' + esc(href) + '">' + action + "</a></li>";
      }).join("");
    });
  }

  /* ---- Farm Store: storefront tabs and status filter ---- */
  var grid = $("[data-products]");
  if (grid && KMA.products) {
    var state = { store: "creamery", status: "all" };
    var hash = location.hash.replace("#", "");
    if (["creamery", "apothecary", "smokehouse", "garden"].indexOf(hash) > -1) state.store = hash;

    var render = function () {
      $$("[data-store-tab]").forEach(function (t) {
        t.setAttribute("aria-selected", t.getAttribute("data-store-tab") === state.store ? "true" : "false");
      });
      $$("[data-store-intro]").forEach(function (p) {
        p.classList.toggle("hidden", p.getAttribute("data-store-intro") !== state.store);
      });
      $$("[data-status-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-status-filter") === state.status ? "true" : "false");
      });
      var items = KMA.products.filter(function (p) {
        return p.store === state.store && (state.status === "all" || p.status === state.status);
      });
      if (!items.length) {
        grid.innerHTML = '<p class="small">Nothing in this group right now. Join the batch drop list to hear when it is.</p>';
        return;
      }
      grid.innerHTML = items.map(function (p) {
        var slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        var btn = p.status === "soon"
          ? '<a class="btn btn--outline btn--sm" href="journal.html#alerts">Join waitlist</a>'
          : '<a class="btn btn--red btn--sm" href="' + esc(p.link || "visit.html#contact") + '">Reserve</a>';
        return '<article class="card"><div style="position:relative">' +
          '<span class="badge-wrap"><span class="badge badge--' + p.status + '">' + STATUS[p.status] + "</span></span>" +
          '<figure class="ph" data-img="images/product-' + slug + '.jpg"><figcaption class="ph__info">' +
          '<span class="ph__tag">Photo 800 x 600: product-' + slug + ".jpg</span>" +
          '<span class="ph__prompt">' + esc(p.name) + " on a weathered gray barnwood surface, soft natural window light from the left, one simple farm prop beside it, warm muted colors, shallow depth of field, realistic product photography, no text.</span>" +
          "</figcaption></figure></div>" +
          '<div class="card__body"><h3>' + esc(p.name) + '</h3><p class="small">' + esc(p.size) + "</p><p>" + esc(p.desc) + "</p>" +
          '<div class="card__foot"><span class="price">' + esc(p.price) + "</span>" + btn + "</div></div></article>";
      }).join("");
      // load any product photos that exist
      $$("[data-img]", grid).forEach(function (el) {
        var src = el.getAttribute("data-img"), img = new Image();
        img.onload = function () { el.style.backgroundImage = "url('" + src + "')"; el.classList.add("has-img"); };
        img.src = src;
      });
    };

    $$("[data-store-tab]").forEach(function (t) {
      t.addEventListener("click", function () {
        state.store = t.getAttribute("data-store-tab");
        history.replaceState(null, "", "#" + state.store);
        render();
      });
    });
    $$("[data-status-filter]").forEach(function (b) {
      b.addEventListener("click", function () { state.status = b.getAttribute("data-status-filter"); render(); });
    });
    render();
  }

  /* ---- Crew filter ---- */
  var crewPills = $$("[data-crew-filter]");
  crewPills.forEach(function (b) {
    b.addEventListener("click", function () {
      var dept = b.getAttribute("data-crew-filter");
      crewPills.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$("[data-dept]").forEach(function (card) {
        card.classList.toggle("hidden", dept !== "all" && card.getAttribute("data-dept") !== dept);
      });
    });
  });

  /* ---- Journal topic filter ---- */
  var topicPills = $$("[data-topic-filter]");
  topicPills.forEach(function (b) {
    b.addEventListener("click", function () {
      var topic = b.getAttribute("data-topic-filter");
      topicPills.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$("[data-topic]").forEach(function (post) {
        post.classList.toggle("hidden", topic !== "all" && post.getAttribute("data-topic") !== topic);
      });
    });
  });

  /* ---- Bloom calendar ---- */
  var months = $("[data-bloom]");
  if (months && KMA.bloom) {
    var noteEl = $("[data-bloom-note]");
    months.innerHTML = KMA.bloom.map(function (b, i) {
      return '<button class="month" type="button" aria-pressed="false" data-i="' + i + '"><span class="label">' + b.m +
        '</span><span class="month__bar flow-' + b.flow + '" aria-hidden="true"></span></button>';
    }).join("");
    var pick = function (i) {
      $$(".month", months).forEach(function (m, j) { m.setAttribute("aria-pressed", i === j ? "true" : "false"); });
      if (noteEl) noteEl.textContent = KMA.bloom[i].m + ": " + KMA.bloom[i].note;
    };
    $$(".month", months).forEach(function (m) {
      m.addEventListener("click", function () { pick(Number(m.getAttribute("data-i"))); });
    });
    pick(new Date().getMonth());
  }

  /* ---- Forms: until a form service is connected (doc 10, step 7),
          show the thank-you message instead of sending. ---- */
  $$("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if ((form.getAttribute("action") || "").indexOf("YOUR_FORM_ID") > -1 || !form.getAttribute("action")) {
        e.preventDefault();
        form.classList.add("is-sent");
        var done = $(".form__done", form);
        if (done) done.focus();
      }
    });
  });

  /* Pre-fill the contact form topic from links like visit.html?topic=Goats#contact */
  var topicSelect = $("#contact-topic");
  var q = new URLSearchParams(location.search).get("topic");
  if (topicSelect && q) topicSelect.value = q;
})();
