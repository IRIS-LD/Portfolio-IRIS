(function () {
  "use strict";
  var root = document.documentElement;

  /* Thème clair ou sombre, mémorisé dans le navigateur */
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}

  var themeBtn = document.getElementById("theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
    });
  }

  /* Menu burger (mobile) */
  var bar = document.getElementById("topbar");
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  if (bar && burger && menu) {
    var setMenu = function (open) {
      bar.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    };
    burger.addEventListener("click", function () {
      setMenu(!bar.classList.contains("open"));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && bar.classList.contains("open")) { setMenu(false); burger.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!bar.contains(e.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 860px)").addEventListener("change", function () { setMenu(false); });
  }

  /* Filtre des tickets par option (SISR / SLAM) */
  var buttons = document.querySelectorAll(".filters button");
  var tickets = document.querySelectorAll(".ticket");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      buttons.forEach(function (x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      tickets.forEach(function (t) {
        t.hidden = !(f === "all" || t.getAttribute("data-opt") === f);
      });
    });
  });

  /* Copie de l'adresse e-mail */
  var copy = document.getElementById("copy");
  var mail = document.getElementById("email");
  if (copy && mail) {
    var label = copy.textContent;
    var done = function (msg) {
      copy.textContent = msg;
      setTimeout(function () { copy.textContent = label; }, 2000);
    };
    var selectMail = function () {
      var r = document.createRange();
      r.selectNodeContents(mail);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
    };
    copy.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail.textContent).then(
          function () { done("Adresse copiée"); },
          function () { selectMail(); done("Adresse sélectionnée"); }
        );
      } else {
        selectMail();
        done("Adresse sélectionnée");
      }
    });
  }
})();
