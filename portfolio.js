/* Stephen A. Parks Jr. portfolio | portfolio.js
   Projects and training lists, the project filter, the hero video pause button
   and the footer year. To add a project, copy one block in PROJECTS. */
(function () {
  "use strict";
  var GH = "https://github.com/JuneArness/";
  var PROJECTS = [
    { name: "REC 517", what: "Website for a planned indoor sports and training facility in Jackson, MI, with events, photo galleries and Sponsor / Donate / Volunteer forms.", img: "project-rec-517.jpg", status: "live", url: "https://junearness.github.io/rec-517/", repo: "rec-517", tech: ["html", "css", "javascript", "sql"] },
    { name: "Charlie’s Chairs", what: "Upholstery and fabric-sales site styled as a digital business card, with an award-winning chair you can flip front to back.", img: "project-charlies-chairs.jpg", status: "live", url: "https://junearness.github.io/Charlie-S-Chairs/", repo: "Charlie-S-Chairs", tech: ["html", "css", "javascript", "sql"] },
    { name: "June Arness Official", what: "My artist website: music, videos, gallery and press kit, rebuilt from a Base44 prototype.", img: "project-june-arness.jpg", status: "live", url: "https://junearness.github.io/June-Arness-The-Artist/", repo: "June-Arness-The-Artist", tech: ["html", "css", "javascript"] },
    { name: "Mel’s Dress Up Studio", what: "A kid-friendly dress-up game that runs entirely in the browser and works offline.", img: "project-mel-dress-up.jpg", status: "live", url: "https://junearness.github.io/mel-dress-up/", repo: "mel-dress-up", tech: ["html", "css", "javascript"] },
    { name: "Iron God Fitness & Nutrition", what: "Personal-training website with a client portal and coach dashboard.", img: "project-iron-god.jpg", status: "progress", repo: "Iron-God-Fitness", tech: ["html", "css", "javascript", "sql"] },
    { name: "Hood 2 Hood Rydas", what: "My car club’s site: a 3D showroom gallery, events, forms and a downloadable Find Help guide.", img: "project-hood-2-hood.jpg", status: "progress", tech: ["html", "css", "javascript", "sql"] },
    { name: "A MAE Zing Deals", what: "Online store for household essentials in S.E. Grand Rapids, with an owner dashboard.", img: "project-a-mae-zing.jpg", status: "progress", repo: "A-MAE-ZING-Deals", tech: ["html", "css", "javascript", "sql"] },
    { name: "#ChooseHappiness", what: "Mental-wellness education and peer-support platform (not therapy or medical care).", img: "project-choosehappiness.jpg", status: "progress", repo: "ChooseHappiness", tech: ["html", "css", "javascript", "sql"] },
    { name: "PSP Entertainment", what: "Record label website with artist pages, music, news and booking.", img: "project-psp-entertainment.jpg", status: "progress", repo: "PSP-Entertainment", tech: ["html", "css", "javascript"] },
    { name: "SAP Development Solutions", what: "My company’s website: services, portfolio and a free SEO audit request.", img: "project-sap.jpg", status: "live", url: "https://junearness.github.io/sap-development-solutions/", repo: "SAP-Development-Solutions", tech: ["html", "css", "javascript"] }
  ];
  var TRAINING = [
    { name: "JavaScript Projects", what: "Calculator, DOM, loops, arrays, functions and jQuery exercises.", repo: "Javascript-projects", tech: ["html", "css", "javascript"] },
    { name: "Python Projects", what: "Assignments with tkinter and sqlite3: file transfer, classes and inheritance.", repo: "Python-Projects", tech: ["python", "sql"] },
    { name: "PyCharm Projects", what: "Python desktop projects, including a tech project and a checkbook app.", repo: "pycharm-projects", tech: ["python", "sql"] },
    { name: "Tech Academy Final Project", what: "The original version of this website, as I first built it.", href: "./tech-academy-final.html", tech: ["html", "css", "javascript"] }
  ];
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function tags(t) { return window.TECH ? '<ul class="tech-tags" aria-label="Built with">' + window.TECH.tags(t) + "</ul>" : ""; }
  var NEWTAB = '<span class="sr-only"> (opens in a new tab)</span>';
  var box = document.querySelector("[data-projects]");
  if (box) {
    box.innerHTML = PROJECTS.map(function (p) {
      var live = p.status === "live";
      return '<article class="proj" data-status="' + p.status + '">' +
        '<div class="proj-shot">' + (p.img ? '<img src="./' + esc(p.img) + '" alt="" loading="lazy" width="720" height="450">' : '<span class="proj-ph" aria-hidden="true">SAP</span>') +
        '<span class="badge ' + (live ? "is-live" : "is-wip") + '">' + (live ? "Live" : "In progress") + "</span></div>" +
        '<div class="proj-body"><h3>' + esc(p.name) + "</h3><p>" + esc(p.what) + "</p>" + tags(p.tech) +
        '<div class="proj-links">' + (live ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">Visit site' + NEWTAB + "</a>" : "") +
        (p.repo ? '<a href="' + GH + esc(p.repo) + '" target="_blank" rel="noopener">Code' + NEWTAB + "</a>" : "") +
        (!live && !p.repo ? '<span class="soon">Launching soon</span>' : "") + "</div></div></article>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b, i, all) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-filter");
        Array.prototype.forEach.call(all, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        Array.prototype.forEach.call(box.children, function (c) { c.hidden = f !== "all" && c.getAttribute("data-status") !== f; });
      });
    });
  }
  var tr = document.querySelector("[data-training]");
  if (tr) tr.innerHTML = TRAINING.map(function (t) {
    var href = t.href || GH + t.repo, ext = !t.href;
    return '<article class="tcard"><h3>' + esc(t.name) + "</h3><p>" + esc(t.what) + "</p>" + tags(t.tech) +
      '<a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + (ext ? "View code on GitHub" + NEWTAB : "Open it") + "</a></article>";
  }).join("");
  if (window.TECH) window.TECH.paint();

  // hero video: pause button, and no motion for people who ask for less
  var v = document.querySelector("[data-hero-video]"), vb = document.querySelector("[data-video-toggle]");
  function setV(play) { if (!v) return; if (play) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    vb.setAttribute("aria-pressed", play ? "false" : "true"); vb.setAttribute("aria-label", play ? "Pause background video" : "Play background video"); vb.textContent = play ? "❚❚" : "▶"; }
  if (v && vb) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) setV(false);
    vb.addEventListener("click", function () { setV(v.paused); });
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (e) { e.textContent = new Date().getFullYear(); });
})();
