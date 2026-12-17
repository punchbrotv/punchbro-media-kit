"use strict";

const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

(function () {
  var KEY = "punchbro-media-kit-theme";
  var OK = ["current", "studio", "dark"];
  function apply(t) {
    if (OK.indexOf(t) < 0) t = "current";
    document.documentElement.setAttribute("data-theme", t);
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.setAttribute("aria-checked", String(b.dataset.setTheme === t));
    });
  }
  var saved = "current";
  try { saved = localStorage.getItem(KEY) || "current"; } catch (e) {}
  apply(saved);
  var group = document.querySelector(".theme-switch");
  if (!group) return;
  group.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-theme]");
    if (!b) return;
    apply(b.dataset.setTheme);
    try { localStorage.setItem(KEY, b.dataset.setTheme); } catch (err) {}
  });
  group.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var bs = Array.prototype.slice.call(group.querySelectorAll("[data-set-theme]"));
    var i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    var n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length];
    n.focus();
    n.click();
  });
})();
