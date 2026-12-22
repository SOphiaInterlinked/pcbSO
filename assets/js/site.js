/* HUAXING PCBA — interaction layer. No dependencies. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var header = doc.getElementById("site-header");
  var mobileNav = doc.querySelector(".mobile-nav");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  root.classList.add("js");

  /* ---------- Header state ---------- */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  if (mobileNav) {
    mobileNav.addEventListener("toggle", function () {
      doc.body.classList.toggle("menu-open", mobileNav.open);
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        mobileNav.open = false;
      }
    });

    doc.addEventListener("click", function (event) {
      if (mobileNav.open && !mobileNav.contains(event.target)) {
        mobileNav.open = false;
      }
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileNav.open) {
        mobileNav.open = false;
        var summary = mobileNav.querySelector("summary");
        if (summary) summary.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && mobileNav.open) {
        mobileNav.open = false;
      }
    });
  }

  /* ---------- Homepage category rail: active section ---------- */
  var railLinks = Array.prototype.slice.call(doc.querySelectorAll("[data-rail-link]"));
  var railSections = Array.prototype.slice.call(doc.querySelectorAll("[data-rail-section]"));
  var categoryBar = doc.querySelector(".category-bar");
  var currentRailId = "";
  var railTicking = false;

  function railOffset() {
    var top = header ? header.offsetHeight : 0;
    if (categoryBar && window.getComputedStyle(categoryBar).display !== "none") {
      top += categoryBar.offsetHeight;
    }
    return top;
  }

  function paintRail(id) {
    if (!id || id === currentRailId) return;
    currentRailId = id;

    railLinks.forEach(function (link) {
      var active = link.getAttribute("data-rail-link") === id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (categoryBar) {
      var activeLink = categoryBar.querySelector(".category-bar__link.is-active");
      if (activeLink) {
        var linkRect = activeLink.getBoundingClientRect();
        var barRect = categoryBar.getBoundingClientRect();
        var outside = linkRect.left < barRect.left + 16 || linkRect.right > barRect.right - 16;
        if (outside) {
          var delta = linkRect.left - barRect.left - 32;
          categoryBar.scrollTo({
            left: categoryBar.scrollLeft + delta,
            behavior: reduceMotion.matches ? "auto" : "smooth"
          });
        }
      }
    }
  }

  function updateRail() {
    railTicking = false;
    if (!railSections.length) return;

    var probe = window.scrollY + railOffset() + Math.min(window.innerHeight * 0.42, 520);
    var active = railSections[0].getAttribute("data-rail-section");

    for (var i = 0; i < railSections.length; i += 1) {
      var section = railSections[i];
      var top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) {
        active = section.getAttribute("data-rail-section");
      }
    }

    paintRail(active);
  }

  function requestRailUpdate() {
    if (railTicking) return;
    railTicking = true;
    window.requestAnimationFrame(updateRail);
  }

  if (railLinks.length && railSections.length) {
    railLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        paintRail(link.getAttribute("data-rail-link"));
      });
    });

    updateRail();
    window.addEventListener("scroll", requestRailUpdate, { passive: true });
    window.addEventListener("resize", requestRailUpdate);
    window.addEventListener("load", requestRailUpdate);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealElements = Array.prototype.slice.call(doc.querySelectorAll("[data-reveal]"));

  function revealAll() {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* ---------- Inquiry form ---------- */
  var form = doc.getElementById("inquiry-form");

  if (form) {
    form.noValidate = true;

    var summary = doc.getElementById("form-summary");
    var summaryList = doc.getElementById("form-summary-list");
    var status = doc.getElementById("form-status");

    var fields = [
      {
        el: doc.getElementById("name"),
        error: doc.getElementById("name-error"),
        validate: function (value) {
          if (!value.trim()) return "Enter your name.";
          return "";
        }
      },
      {
        el: doc.getElementById("email"),
        error: doc.getElementById("email-error"),
        validate: function (value) {
          var email = value.trim();
          if (!email) return "Enter your email address.";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
            return "Enter a valid email address, like name@company.com.";
          }
          return "";
        }
      },
      {
        el: doc.getElementById("phone"),
        error: doc.getElementById("phone-error"),
        validate: function (value) {
          var phone = value.trim();
          if (!phone) return "";
          if (!/^[0-9+().\-\s]+$/.test(phone)) {
            return "Enter a phone number using digits, spaces, + or - only.";
          }
          var digits = phone.replace(/\D/g, "");
          if (digits.length < 7 || digits.length > 15) {
            return "Enter a phone number with 7 to 15 digits.";
          }
          return "";
        }
      },
      {
        el: doc.getElementById("message"),
        error: doc.getElementById("message-error"),
        validate: function (value) {
          var message = value.trim();
          if (!message) return "Tell us what you need.";
          if (message.length < 10) return "Add a little more detail — at least 10 characters.";
          return "";
        }
      }
    ];

    fields = fields.filter(function (field) {
      return field.el && field.error;
    });

    function setFieldError(field, message) {
      if (message) {
        field.el.setAttribute("aria-invalid", "true");
        field.error.textContent = message;
      } else {
        field.el.removeAttribute("aria-invalid");
        field.error.textContent = "";
      }
    }

    function collectErrors() {
      var errors = [];
      fields.forEach(function (field) {
        var message = field.validate(field.el.value);
        setFieldError(field, message);
        if (message) errors.push({ field: field, message: message });
      });
      return errors;
    }

    function renderSummary(errors, focusSummary) {
      if (!errors.length) {
        summary.hidden = true;
        summaryList.textContent = "";
        return;
      }

      summaryList.textContent = "";
      errors.forEach(function (item) {
        var li = doc.createElement("li");
        var link = doc.createElement("a");
        link.href = "#" + item.field.el.id;
        link.textContent = item.message;
        link.dataset.fieldId = item.field.el.id;
        li.appendChild(link);
        summaryList.appendChild(li);
      });

      summary.hidden = false;

      if (focusSummary) {
        summary.focus();
      }
    }

    function refreshAfterEdit() {
      var errors = collectErrors();
      renderSummary(errors, false);
    }

    fields.forEach(function (field) {
      field.el.addEventListener("blur", function () {
        if (form.dataset.attempted === "true") {
          refreshAfterEdit();
        } else if (field.el.value.trim() !== "") {
          setFieldError(field, field.validate(field.el.value));
        }
      });

      field.el.addEventListener("input", function () {
        if (form.dataset.attempted === "true") {
          refreshAfterEdit();
        } else if (field.el.getAttribute("aria-invalid") === "true") {
          setFieldError(field, field.validate(field.el.value));
        }
      });
    });

    summaryList.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-field-id]");
      if (!link) return;
      event.preventDefault();
      var target = doc.getElementById(link.dataset.fieldId);
      if (target) {
        target.focus();
        target.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      form.dataset.attempted = "true";

      var errors = collectErrors();
      renderSummary(errors, true);

      if (errors.length) {
        if (status) status.textContent = "";
        return;
      }

      var name = fields[0] ? fields[0].el.value.trim() : "";
      var email = fields[1] ? fields[1].el.value.trim() : "";
      var phone = fields[2] ? fields[2].el.value.trim() : "";
      var message = fields[3] ? fields[3].el.value.trim() : "";

      var subject = "Website quote request — " + name;
      var body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + (phone || "Not provided") + "\n\n" +
        "Message:\n" + message + "\n";

      var mailto =
        "mailto:sales@ems-pcba.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (status) {
        status.textContent =
          "Your email app should now be open with the inquiry addressed to sales@ems-pcba.com. " +
          "If nothing happens, email us directly at sales@ems-pcba.com.";
      }

      window.setTimeout(function () {
        window.location.href = mailto;
      }, 80);
    });
  }
})();
