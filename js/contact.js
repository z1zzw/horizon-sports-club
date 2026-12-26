/* =========================================================
   contact.js - validation for the "Contact us" form
   Uses the HTML5 Constraint Validation API (required, type,
   pattern, min/max, minlength) + bilingual error messages.
   ========================================================= */
(function () {
  "use strict";

  var form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  var MSG = {
    ar: {
      required: "هذا الحقل مطلوب.",
      email: "أدخل بريدًا إلكترونيًا صحيحًا مثل name@example.com",
      short: "النص قصير جدًا.",
      min: "القيمة أقل من الحد المسموح.",
      max: "القيمة أكبر من الحد المسموح.",
      pattern: "الصيغة غير صحيحة.",
      success: "تم استلام رسالتك بنجاح، شكرًا "
    },
    en: {
      required: "This field is required.",
      email: "Enter a valid email such as name@example.com",
      short: "The text is too short.",
      min: "The value is below the allowed minimum.",
      max: "The value is above the allowed maximum.",
      pattern: "The format is not valid.",
      success: "Your message was received successfully. Thank you, "
    }
  };

  function currentLang() {
    return document.documentElement.lang === "en" ? "en" : "ar";
  }

  // Build the right message for the first failed rule of a field
  function messageFor(el) {
    var lang = currentLang();
    var v = el.validity;
    var m = MSG[lang];

    if (v.valueMissing) return m.required;
    if (v.typeMismatch) return m.email;
    if (v.patternMismatch) return el.getAttribute("data-pattern-" + lang) || m.pattern;
    if (v.tooShort) return m.short;
    if (v.rangeUnderflow) return m.min;
    if (v.rangeOverflow) return m.max;
    return "";
  }

  function errorBox(el) {
    var wrap = el.closest(".field");
    return wrap ? wrap.querySelector(".error") : null;
  }

  function validateField(el) {
    var wrap = el.closest(".field");
    var box = errorBox(el);
    if (wrap) wrap.classList.add("touched");
    if (box) box.textContent = el.checkValidity() ? "" : messageFor(el);
    return el.checkValidity();
  }

  var fields = form.querySelectorAll("input:not([type=radio]), select, textarea");
  var radios = form.querySelectorAll("input[type=radio]");

  fields.forEach(function (el) {
    el.addEventListener("blur", function () {
      validateField(el);
    });
    el.addEventListener("input", function () {
      if (el.closest(".field").classList.contains("touched")) {
        validateField(el);
      }
    });
  });

  radios.forEach(function (r) {
    r.addEventListener("change", function () {
      validateField(radios[0]);
    });
  });

  // Date can not be in the past
  var dateInput = document.getElementById("startDate");
  if (dateInput) {
    var now = new Date();
    var iso =
      now.getFullYear() +
      "-" +
      String(now.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(now.getDate()).padStart(2, "0");
    dateInput.min = iso;
  }

  // Characters counter for the textarea
  var message = document.getElementById("message");
  var counter = document.getElementById("msgCount");
  if (message && counter) {
    message.addEventListener("input", function () {
      counter.textContent = message.value.length + " / " + message.maxLength;
    });
  }

  // Re-translate visible error messages when the language changes
  document.addEventListener("langchange", function () {
    fields.forEach(function (el) {
      if (el.closest(".field").classList.contains("touched")) validateField(el);
    });
    var ok = document.getElementById("formSuccess");
    if (ok && !ok.hidden) showSuccess();
  });

  var successBox = document.getElementById("formSuccess");
  var lastName = "";

  function showSuccess() {
    successBox.textContent = MSG[currentLang()].success + lastName + ".";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var firstInvalid = null;
    fields.forEach(function (el) {
      if (!validateField(el) && !firstInvalid) firstInvalid = el;
    });
    if (!validateField(radios[0]) && !firstInvalid) firstInvalid = radios[0];

    if (firstInvalid) {
      firstInvalid.focus();
      successBox.hidden = true;
      return;
    }

    // All data is valid (this demo has no server, so we just confirm)
    lastName = document.getElementById("fullName").value.trim();

    // reset() fires the "reset" handler below (which hides the message),
    // so we clear the form first and show the success message after it.
    form.reset();
    successBox.hidden = false;
    showSuccess();
    successBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  form.addEventListener("reset", function () {
    successBox.hidden = true;
    form.querySelectorAll(".field").forEach(function (f) {
      f.classList.remove("touched");
    });
    form.querySelectorAll(".error").forEach(function (er) {
      er.textContent = "";
    });
    if (counter) counter.textContent = "0 / " + message.maxLength;
  });
})();
