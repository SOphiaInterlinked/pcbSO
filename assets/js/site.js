/* HUAXING PCBA — interaction layer. No dependencies. */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var header = doc.getElementById("site-header");
  var mobileNav = doc.querySelector(".mobile-nav");
  var mobileSummary = mobileNav ? mobileNav.querySelector("summary") : null;
  var mainNav = doc.querySelector(".main-nav");
  var mainIndicator = doc.querySelector(".main-nav__indicator");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var pageRegions = Array.prototype.slice.call(doc.querySelectorAll("main, .site-footer"));

  root.classList.add("js");

  /* ---------- Header state ---------- */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  function setPageInert(state) {
    pageRegions.forEach(function (region) {
      if ("inert" in region) {
        region.inert = state;
      } else if (state) {
        region.setAttribute("inert", "");
      } else {
        region.removeAttribute("inert");
      }
    });
  }

  if (mobileNav) {
    mobileNav.addEventListener("toggle", function () {
      var open = mobileNav.open;
      doc.body.classList.toggle("menu-open", open);
      setPageInert(open);
      if (mobileSummary) {
        var summaryLabel = mobileSummary.querySelector(".sr-only");
        if (summaryLabel) summaryLabel.textContent = open ? "Close menu" : "Menu";
      }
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
      if (!mobileNav.open) return;

      if (event.key === "Escape") {
        mobileNav.open = false;
        if (mobileSummary) mobileSummary.focus();
        return;
      }

      if (event.key !== "Tab") return;

      var focusables = Array.prototype.slice
        .call(
          mobileNav.querySelectorAll(
            'summary, a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        .filter(function (element) {
          return element.getClientRects().length > 0;
        });

      if (!focusables.length) return;

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && mobileNav.open) {
        mobileNav.open = false;
      }
    });
  }

  /* ---------- Main navigation: hover / focus indicator ---------- */
  var navActiveLink = mainNav ? mainNav.querySelector('.main-nav__link[aria-current="page"]') : null;

  function moveIndicator(link) {
    if (!mainNav || !mainIndicator || !link) return;
    var navRect = mainNav.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    if (!linkRect.width) return;
    mainIndicator.style.setProperty("--indicator-x", linkRect.left - navRect.left + "px");
    mainIndicator.style.setProperty("--indicator-w", linkRect.width + "px");
  }

  function restoreIndicator() {
    if (!mainNav || !mainIndicator) return;
    var focused = doc.activeElement;
    if (focused && focused.classList && focused.classList.contains("main-nav__link") && mainNav.contains(focused)) {
      moveIndicator(focused);
    } else if (navActiveLink) {
      moveIndicator(navActiveLink);
    }
    mainNav.classList.add("is-ready");
  }

  function initNavIndicator() {
    restoreIndicator();
  }

  if (mainNav && mainIndicator) {
    mainNav.addEventListener("mouseover", function (event) {
      var link = event.target.closest(".main-nav__link");
      if (link) moveIndicator(link);
    });

    mainNav.addEventListener("mouseleave", restoreIndicator);

    mainNav.addEventListener("focusin", function (event) {
      var link = event.target.closest(".main-nav__link");
      if (link) moveIndicator(link);
    });

    mainNav.addEventListener("focusout", function () {
      window.requestAnimationFrame(restoreIndicator);
    });

    window.addEventListener("resize", function () {
      window.requestAnimationFrame(restoreIndicator);
    });

    window.addEventListener("load", initNavIndicator);
    if (doc.fonts && doc.fonts.ready) {
      doc.fonts.ready.then(initNavIndicator);
    }
    initNavIndicator();
  }

  /* ---------- Smooth same-page anchors with fixed-header offset ---------- */
  doc.addEventListener("click", function (event) {
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    var link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip-link")) return;

    var href = link.getAttribute("href");
    if (!href || href === "#") return;

    var id = decodeURIComponent(href.slice(1));
    if (!id) return;

    var target = doc.getElementById(id);
    if (!target) return;

    event.preventDefault();

    var behavior = reduceMotion.matches ? "auto" : "smooth";

    function go() {
      if (id === "site-header") {
        window.scrollTo({ top: 0, behavior: behavior });
      } else {
        target.scrollIntoView({ behavior: behavior, block: "start" });
      }

      if (window.history && window.history.pushState) {
        try {
          window.history.pushState(null, "", href);
        } catch (error) {
          /* file:// and sandboxed contexts can reject history updates. */
        }
      }
    }

    if (mobileNav && mobileNav.contains(link)) {
      if (mobileNav.open) mobileNav.open = false;
      doc.body.classList.remove("menu-open");
      setPageInert(false);
      window.setTimeout(go, 80);
      return;
    }

    go();
  });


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
