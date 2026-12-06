(function () {
  var LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "portfolio-lang";

  window.LANG = window.LANG || {};
  var dictionaries = {};
  LANGS.forEach(function (code) {
    var dict = window.LANG[code];
    if (dict && typeof dict === "object") dictionaries[code] = dict;
  });

  function t(key) {
    var lang = document.documentElement.getAttribute("lang") || "en";
    var dict = dictionaries[lang] || dictionaries.en || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function apply(lang) {
    if (!dictionaries[lang]) lang = "en";
    document.documentElement.setAttribute("lang", lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = t(nodes[i].getAttribute("data-i18n"));
      if (value !== null) nodes[i].textContent = value;
    }
    var buttons = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.toggle("active", buttons[j].getAttribute("data-lang") === lang);
    }
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".lang-switch button[data-lang]");
    if (!button) return;
    apply(button.getAttribute("data-lang"));
  });

  document.addEventListener("DOMContentLoaded", function () {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    apply(LANGS.indexOf(saved) !== -1 ? saved : "en");
  });

  window.applyLanguage = apply;
})();
