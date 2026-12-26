/* =========================================================
   gallery.js - simple lightbox for the gallery images
   ========================================================= */
(function () {
  "use strict";

  var box = document.getElementById("lightbox");
  var bigImg = document.getElementById("lightboxImg");
  var closeBtn = document.getElementById("lightboxClose");
  if (!box || !bigImg) {
    return;
  }

  document.querySelectorAll(".thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      var img = thumb.querySelector("img");
      bigImg.src = img.getAttribute("src");
      bigImg.alt = img.getAttribute("alt");
      box.classList.add("open");
    });
  });

  function close() {
    box.classList.remove("open");
  }

  closeBtn.addEventListener("click", close);
  box.addEventListener("click", function (e) {
    if (e.target === box) {
      close();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      close();
    }
  });
})();
