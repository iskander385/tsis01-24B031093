(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector('[data-testid="menu"]');
    var menu = document.getElementById("nav-links");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a") && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
})();
