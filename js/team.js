/* =========================================================
   team.js - Group members page
   Shows the members inside a <ul> in RANDOM order every time
   the page is loaded / refreshed (Fisher-Yates shuffle).

   TO ADD MORE MEMBERS: just copy one object inside MEMBERS
   and add a comma between the objects.
   ========================================================= */
(function () {
  "use strict";

  var MEMBERS = [
    {
      ar: "أحمد عمر العطوي",
      en: "Ahmed Omar Al-Atawi",
      id: "451007570",
      roleAr: "مصمم ومطوّر الموقع",
      roleEn: "Website designer & developer"
    }
    // , { ar: "...", en: "...", id: "...", roleAr: "...", roleEn: "..." }
  ];

  var list = document.getElementById("members");
  var shuffleBtn = document.getElementById("shuffleBtn");
  if (!list) {
    return;
  }

  // Fisher-Yates shuffle (returns a new random order)
  function shuffle(array) {
    var a = array.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  var order = shuffle(MEMBERS);

  function render() {
    var lang = document.documentElement.lang === "en" ? "en" : "ar";
    list.innerHTML = "";

    order.forEach(function (m) {
      var name = lang === "ar" ? m.ar : m.en;
      var role = lang === "ar" ? m.roleAr : m.roleEn;

      var li = document.createElement("li");
      li.className = "member";

      var avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.textContent = name.charAt(0);

      var h3 = document.createElement("h3");
      h3.textContent = name;

      var p = document.createElement("p");
      p.textContent = role;

      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = (lang === "ar" ? "الرقم الجامعي: " : "University ID: ") + m.id;

      li.appendChild(avatar);
      li.appendChild(h3);
      li.appendChild(p);
      li.appendChild(tag);
      list.appendChild(li);
    });
  }

  render();

  // Re-render when the language changes (names switch Arabic <-> English)
  document.addEventListener("langchange", render);

  // Button: shuffle again without reloading
  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", function () {
      order = shuffle(order);
      render();
    });
  }
})();
