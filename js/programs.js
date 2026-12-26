/* =========================================================
   programs.js - filter buttons for the programs table
   ========================================================= */
(function () {
  "use strict";

  var buttons = document.querySelectorAll(".filter-btn");
  var rows = document.querySelectorAll("#programsTable tbody tr");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");

      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      rows.forEach(function (row) {
        var show = filter === "all" || row.getAttribute("data-type") === filter;
        row.hidden = !show;
      });
    });
  });
})();
