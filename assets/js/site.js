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
      if (window.innerWidth > 1100 && mobileNav.open) {
        mobileNav.open = false;
      }
    });
  }


  /* ---------- Resources dropdown ---------- */
  var navMenus = Array.prototype.slice.call(doc.querySelectorAll("[data-nav-menu]"));

  if (navMenus.length) {
    navMenus.forEach(function (menu) {
      var summary = menu.querySelector("summary");

      menu.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.open) {
          menu.open = false;
          if (summary) summary.focus();
        }
      });

      menu.addEventListener("focusout", function () {
        window.requestAnimationFrame(function () {
          if (menu.open && !menu.contains(doc.activeElement)) {
            menu.open = false;
          }
        });
      });
    });

    doc.addEventListener("click", function (event) {
      navMenus.forEach(function (menu) {
        if (menu.open && !menu.contains(event.target)) {
          menu.open = false;
        }
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth <= 1100) {
        navMenus.forEach(function (menu) {
          menu.open = false;
        });
      }
    });
  }

  /* ---------- Main navigation: hover / focus indicator ---------- */
  var navActiveLink = mainNav ? mainNav.querySelector(".main-nav__link[aria-current]") : null;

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

  /* ---------- PCB price estimator ---------- */
  var priceForm = doc.getElementById("price-form");

  if (priceForm) {
    var priceMoney = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    });
    var priceUnitMoney = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    var priceVolume = {
      5: 1.6,
      10: 1.45,
      25: 1.3,
      50: 1.15,
      100: 1,
      250: 0.9,
      500: 0.82,
      1000: 0.74,
      2500: 0.66,
      5000: 0.6,
      10000: 0.56
    };
    var priceFinishFactor = {
      HASL: 1,
      ENIG: 1.18,
      OSP: 0.95,
      "Immersion silver": 1.12
    };
    var priceThicknessFactor = {
      0.8: 0.95,
      1.0: 1.0,
      1.2: 1.03,
      1.6: 1.1,
      2.0: 1.2,
      2.4: 1.35,
      3.0: 1.5
    };
    var priceLayersAllowed = [1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32];
    var priceTotalOutput = doc.getElementById("price-total");
    var priceUnitOutput = doc.getElementById("price-unit");
    var priceLeadOutput = doc.getElementById("price-lead");
    var priceScopeOutput = doc.getElementById("price-scope");
    var priceAnnounce = doc.getElementById("price-announce");
    var priceError = doc.getElementById("price-error");
    var priceValue = doc.getElementById("price-value");
    var leadValue = doc.getElementById("lead-value");
    var priceSubmit = priceForm.querySelector('button[type="submit"]');

    function updatePrice() {
      var layers = Number(doc.getElementById("price-layers").value);
      var thickness = Number(doc.getElementById("price-thickness").value);
      var length = Number(doc.getElementById("price-length").value);
      var width = Number(doc.getElementById("price-width").value);
      var qty = Number(doc.getElementById("price-qty").value);
      var finish = doc.getElementById("price-finish").value;

      var valid =
        priceLayersAllowed.indexOf(layers) !== -1 &&
        priceThicknessFactor[thickness] !== undefined &&
        priceFinishFactor[finish] !== undefined &&
        priceVolume[qty] !== undefined &&
        Number.isFinite(length) &&
        Number.isFinite(width) &&
        length >= 10 &&
        length <= 600 &&
        width >= 10 &&
        width <= 600;

      if (!valid) {
        if (priceTotalOutput) priceTotalOutput.textContent = "\u2014";
        if (priceUnitOutput) priceUnitOutput.textContent = "Enter a board size to calculate.";
        if (priceLeadOutput) priceLeadOutput.textContent = "\u2014";
        if (priceScopeOutput) priceScopeOutput.textContent = "\u2014";
        if (priceError) priceError.textContent = "Enter a length and width between 10 and 600 mm.";
        if (priceAnnounce) priceAnnounce.textContent = "Enter a valid board size.";
        if (priceValue) priceValue.value = "";
        if (leadValue) leadValue.value = "";
        if (priceSubmit) priceSubmit.disabled = true;
        return;
      }

      var areaCm2 = (length * width) / 100;
      var layerFactor = Math.pow(layers, 1.35);
      var perBoard = areaCm2 * 0.002 * layerFactor;
      var setup = 28 + 18 * layers;
      var total =
        setup +
        perBoard * qty * priceVolume[qty] * priceFinishFactor[finish] * priceThicknessFactor[thickness];
      var referenceTotal = Math.round(total);
      var perBoardReference = referenceTotal / qty;

      var days = 5;
      if (layers >= 4) days += 1;
      if (layers >= 8) days += 1;
      if (layers >= 16) days += 1;
      if (layers >= 24) days += 2;
      if (thickness >= 2.0) days += 1;
      if (qty >= 250) days += 1;
      if (qty >= 1000) days += 1;
      if (qty >= 5000) days += 1;
      if (qty >= 10000) days += 1;

      if (priceError) priceError.textContent = "";
      if (priceTotalOutput) priceTotalOutput.textContent = priceMoney.format(referenceTotal);
      if (priceUnitOutput) {
        priceUnitOutput.textContent = "Approx. " + priceUnitMoney.format(perBoardReference) + " / board";
      }
      if (priceLeadOutput) priceLeadOutput.textContent = "Approx. " + days + " working days";
      if (priceScopeOutput) priceScopeOutput.textContent = qty.toLocaleString("en-US") + " boards";
      if (priceAnnounce) {
        priceAnnounce.textContent =
          "Reference total " +
          priceMoney.format(referenceTotal) +
          ", approximately " +
          priceUnitMoney.format(perBoardReference) +
          " per board, roughly " +
          days +
          " working days.";
      }
      if (priceValue) priceValue.value = String(referenceTotal);
      if (leadValue) leadValue.value = String(days);
      if (priceSubmit) priceSubmit.disabled = false;
    }

    priceForm.addEventListener("input", updatePrice);
    priceForm.addEventListener("change", updatePrice);
    priceForm.addEventListener("submit", function (event) {
      event.preventDefault();
      updatePrice();
      if (priceSubmit && priceSubmit.disabled) return;

      var params = new URLSearchParams();
      var data = new FormData(priceForm);
      data.forEach(function (value, key) {
        params.set(key, String(value));
      });
      params.set("from", "price");

      window.location.href =
        (priceForm.getAttribute("action") || "../contact.html") + "?" + params.toString() + "#inquiry";
    });

    updatePrice();
  }

  /* ---------- Inquiry form ---------- */
  var form = doc.getElementById("inquiry-form");

  if (form) {
    form.noValidate = true;

    var CLASS_ENDPOINT = "https://inquiry-proxy.cpu152650311.workers.dev/inquiry";
    var SOURCE = "郭佳唯";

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

    var sending = false;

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

    /* Price estimator handoff: copy the chosen specs into the message. */
    var priceParams = null;
    try {
      priceParams = new URLSearchParams(window.location.search);
    } catch (error) {
      priceParams = null;
    }

    if (priceParams && priceParams.get("from") === "price") {
      var pricePrefillNote = doc.getElementById("price-prefill-note");
      var priceMessageField = doc.getElementById("message");
      var priceLayers = priceParams.get("layers") || "";
      var priceThickness = priceParams.get("thickness") || "";
      var priceLength = priceParams.get("length") || "";
      var priceWidth = priceParams.get("width") || "";
      var priceQty = priceParams.get("qty") || "";
      var priceFinish = priceParams.get("finish") || "";
      var priceReference = Number(priceParams.get("reference_price"));
      var priceLeadDays = Number(priceParams.get("lead_time_days"));
      var priceLayersAllowed = ["1", "2", "4", "6", "8", "10", "12", "16", "20", "24", "32"];
      var priceThicknessAllowed = ["0.8", "1.0", "1.2", "1.6", "2.0", "2.4", "3.0"];
      var priceQtyAllowed = ["5", "10", "25", "50", "100", "250", "500", "1000", "2500", "5000", "10000"];
      var priceFinishAllowed = ["HASL", "ENIG", "OSP", "Immersion silver"];
      var priceLengthNumber = Number(priceLength);
      var priceWidthNumber = Number(priceWidth);
      var priceHandoffValid =
        priceLayersAllowed.indexOf(priceLayers) !== -1 &&
        priceThicknessAllowed.indexOf(priceThickness) !== -1 &&
        priceQtyAllowed.indexOf(priceQty) !== -1 &&
        priceFinishAllowed.indexOf(priceFinish) !== -1 &&
        Number.isFinite(priceLengthNumber) &&
        Number.isFinite(priceWidthNumber) &&
        priceLengthNumber >= 10 &&
        priceLengthNumber <= 600 &&
        priceWidthNumber >= 10 &&
        priceWidthNumber <= 600 &&
        Number.isFinite(priceReference) &&
        priceReference > 0 &&
        Number.isFinite(priceLeadDays) &&
        priceLeadDays > 0;

      if (priceHandoffValid && priceMessageField && priceMessageField.value.trim() === "") {
        var priceQtyNumber = Number(priceQty);
        var priceTotalText = priceReference.toLocaleString("en-US", { maximumFractionDigits: 0 });
        var pricePerBoardText = (priceReference / priceQtyNumber).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
        priceMessageField.value = [
          "Price estimator reference request.",
          "Layers: " + priceLayers,
          "Board thickness: " + priceThickness + " mm",
          "Board size: " + priceLengthNumber + " x " + priceWidthNumber + " mm",
          "Quantity: " + priceQtyNumber.toLocaleString("en-US") + " boards",
          "Surface finish: " + priceFinish,
          "Reference total: $" + priceTotalText + " USD (approx. $" + pricePerBoardText + " / board)",
          "Reference lead time: approx. " + priceLeadDays + " working days",
          "",
          "Reference price only \u2014 final price is subject to quotation. Please confirm the final price, lead time, stackup and test requirements.",
          "Bare board only; assembly and freight are not included."
        ].join("\n");

        if (pricePrefillNote) {
          pricePrefillNote.textContent = "";
          var pricePrefillLabel = doc.createElement("strong");
          pricePrefillLabel.textContent = "Price estimator";
          pricePrefillNote.appendChild(pricePrefillLabel);
          pricePrefillNote.appendChild(
            doc.createTextNode(
              " The selections were added to the message below. Review and edit them before sending."
            )
          );
          pricePrefillNote.hidden = false;
        }

        form.setAttribute("data-subject", "Price estimator inquiry");
        var subjectInput = form.querySelector('input[name="_subject"]');
        if (subjectInput) {
          subjectInput.value = "Price estimator inquiry from HUAXING PCBA website";
        }
      }
    }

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

      function fieldValue(id) {
        var field = doc.getElementById(id);
        return field ? field.value.trim() : "";
      }

      var name = fieldValue("name");
      var email = fieldValue("email");
      var phone = fieldValue("phone");
      var company = fieldValue("company");
      var message = fieldValue("message");
      var honeypot = form.querySelector('input[name="_honey"]');
      var honeyValue = honeypot ? honeypot.value : "";

      var endpoint =
        form.getAttribute("data-endpoint") ||
        "https://formsubmit.co/ajax/2510763805@qq.com";
      var submitButton = form.querySelector('button[type="submit"]');
      var originalLabel = submitButton ? submitButton.innerHTML : "";

      function setStatus(text, isError) {
        if (!status) return;
        status.textContent = text;
        status.classList.toggle("form-status--error", Boolean(isError));
      }

      function restoreButton() {
        if (!submitButton) return;
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = originalLabel;
      }

      if (sending) return;
      sending = true;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
        submitButton.textContent = "Sending…";
      }
      setStatus("Sending your inquiry…", false);

      /* 1. Email the inquiry to the site owner. */
      var emailRequest = fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone || "Not provided",
          company: company,
          message: message,
          _replyto: email,
          _subject: (form.getAttribute("data-subject") || "New website inquiry") + " — " + name,
          _template: "table",
          _captcha: "false",
          _honey: honeyValue
        })
      })
        .then(function (response) {
          return response.text().then(function (text) {
            var data = {};
            try {
              data = JSON.parse(text);
            } catch (error) {
              data = {};
            }
            if (
              !response.ok ||
              data.success === false ||
              data.success === "false"
            ) {
              throw new Error((data && data.message) || "Submission failed");
            }
            return true;
          });
        })
        .catch(function () {
          return false;
        });

      /* 2. Record the inquiry in the class system with this site's source id. */
      var classRequest = fetch(CLASS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          source: SOURCE,
          name: name,
          email: email,
          company: company,
          message: message,
          site_url: location.origin,
          page: location.pathname,
          _honey: honeyValue
        })
      })
        .then(function (response) {
          return response.json();
        });

      Promise.all([emailRequest, classRequest])
        .then(function (results) {
          var classResult = results[1];
          if (classResult && classResult.success) {
            if (!results[0] && window.console) {
              console.warn("Inquiry email could not be sent, but the class record succeeded.");
            }
            setStatus("Thank you — your inquiry has been received.", false);
            form.reset();
            form.removeAttribute("data-subject");
            if (pricePrefillNote) pricePrefillNote.hidden = true;
            form.dataset.attempted = "false";
            fields.forEach(function (field) {
              setFieldError(field, "");
            });
            if (summary) summary.hidden = true;
            if (summaryList) summaryList.textContent = "";
          } else {
            setStatus(
              (classResult && classResult.message) ||
                "Please fill in name, email and message.",
              true
            );
          }
        })
        .catch(function () {
          setStatus("Network error — please try again.", true);
        })
        .then(function () {
          sending = false;
          restoreButton();
        });
    });
  }

  /* ---------- Structured PCB quote form ---------- */
  var quoteForm = doc.getElementById("quote-form");

  if (quoteForm) {
    quoteForm.noValidate = true;

    var QUOTE_ENDPOINT = "https://formsubmit.co/ajax/2510763805@qq.com";
    var QUOTE_CLASS_ENDPOINT = "https://inquiry-proxy.cpu152650311.workers.dev/inquiry";
    var QUOTE_SOURCE = "郭佳唯";
    var quoteSenderName = "Quote request (website)";
    var quoteSummary = doc.getElementById("quote-form-summary");
    var quoteSummaryList = doc.getElementById("quote-form-summary-list");
    var quoteStatus = doc.getElementById("quote-form-status");

    function quoteFieldValue(id) {
      var field = doc.getElementById(id);
      return field ? field.value.trim() : "";
    }

    function quoteSelectedText(id) {
      var field = doc.getElementById(id);
      if (!field || field.selectedIndex < 0) return "";
      return field.options[field.selectedIndex].text;
    }

    var quoteFields = [
      {
        el: doc.getElementById("quote-quantity"),
        error: doc.getElementById("quote-quantity-error"),
        validate: function (value) {
          if (!value) return "Enter the quantity.";
          var quantity = Number(value);
          if (!Number.isFinite(quantity) || quantity < 1 || Math.floor(quantity) !== quantity) {
            return "Enter a whole number of 1 or more.";
          }
          return "";
        }
      },
      {
        el: doc.getElementById("quote-layers"),
        error: doc.getElementById("quote-layers-error"),
        validate: function (value) {
          return value ? "" : "Choose the number of layers.";
        }
      },
      {
        el: doc.getElementById("quote-length"),
        error: doc.getElementById("quote-length-error"),
        validate: function (value) {
          if (!value) return "Enter the board length in mm.";
          var length = Number(value);
          if (!Number.isFinite(length) || length <= 0) return "Enter a positive length in mm.";
          return "";
        }
      },
      {
        el: doc.getElementById("quote-width"),
        error: doc.getElementById("quote-width-error"),
        validate: function (value) {
          if (!value) return "Enter the board width in mm.";
          var width = Number(value);
          if (!Number.isFinite(width) || width <= 0) return "Enter a positive width in mm.";
          return "";
        }
      },
      {
        el: doc.getElementById("quote-thickness"),
        error: doc.getElementById("quote-thickness-error"),
        validate: function (value) {
          return value ? "" : "Choose the board thickness.";
        }
      },
      {
        el: doc.getElementById("quote-finish"),
        error: doc.getElementById("quote-finish-error"),
        validate: function (value) {
          return value ? "" : "Choose a surface finish.";
        }
      },
      {
        el: doc.getElementById("quote-lead-time"),
        error: doc.getElementById("quote-lead-time-error"),
        validate: function (value) {
          return value ? "" : "Choose a lead time.";
        }
      },
      {
        el: doc.getElementById("quote-gerber"),
        error: doc.getElementById("quote-gerber-error"),
        validate: function (value) {
          return value ? "" : "Tell us whether you have Gerber files.";
        }
      },
      {
        el: doc.getElementById("quote-email"),
        error: doc.getElementById("quote-email-error"),
        validate: function (value) {
          var email = value.trim();
          if (!email) return "Enter your email address.";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
            return "Enter a valid email address, like name@company.com.";
          }
          return "";
        }
      }
    ].filter(function (field) {
      return field.el && field.error;
    });

    var quoteSending = false;

    function quoteSetError(field, message) {
      if (message) {
        field.el.setAttribute("aria-invalid", "true");
        field.error.textContent = message;
      } else {
        field.el.removeAttribute("aria-invalid");
        field.error.textContent = "";
      }
    }

    function collectQuoteErrors() {
      var errors = [];
      quoteFields.forEach(function (field) {
        var message = field.validate(field.el.value);
        quoteSetError(field, message);
        if (message) errors.push({ field: field, message: message });
      });
      return errors;
    }

    function renderQuoteSummary(errors, focusSummary) {
      if (!errors.length) {
        quoteSummary.hidden = true;
        quoteSummaryList.textContent = "";
        return;
      }

      quoteSummaryList.textContent = "";
      errors.forEach(function (item) {
        var li = doc.createElement("li");
        var link = doc.createElement("a");
        link.href = "#" + item.field.el.id;
        link.textContent = item.message;
        link.dataset.fieldId = item.field.el.id;
        li.appendChild(link);
        quoteSummaryList.appendChild(li);
      });

      quoteSummary.hidden = false;

      if (focusSummary) {
        quoteSummary.focus();
      }
    }

    function refreshQuoteAfterEdit() {
      var errors = collectQuoteErrors();
      renderQuoteSummary(errors, false);
    }

    quoteFields.forEach(function (field) {
      field.el.addEventListener("blur", function () {
        if (quoteForm.dataset.attempted === "true") {
          refreshQuoteAfterEdit();
        } else if (field.el.value.trim() !== "") {
          quoteSetError(field, field.validate(field.el.value));
        }
      });

      field.el.addEventListener("input", function () {
        if (quoteForm.dataset.attempted === "true") {
          refreshQuoteAfterEdit();
        } else if (field.el.getAttribute("aria-invalid") === "true") {
          quoteSetError(field, field.validate(field.el.value));
        }
      });

      field.el.addEventListener("change", function () {
        if (quoteForm.dataset.attempted === "true") {
          refreshQuoteAfterEdit();
        } else if (field.el.getAttribute("aria-invalid") === "true") {
          quoteSetError(field, field.validate(field.el.value));
        }
      });
    });

    quoteSummaryList.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-field-id]");
      if (!link) return;
      event.preventDefault();
      var target = doc.getElementById(link.dataset.fieldId);
      if (target) {
        target.focus();
        target.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
      }
    });

    quoteForm.addEventListener("submit", function (event) {
      event.preventDefault();
      quoteForm.dataset.attempted = "true";

      var errors = collectQuoteErrors();
      renderQuoteSummary(errors, true);

      if (errors.length) {
        if (quoteStatus) quoteStatus.textContent = "";
        return;
      }

      var quantity = quoteFieldValue("quote-quantity");
      var layers = quoteFieldValue("quote-layers");
      var length = quoteFieldValue("quote-length");
      var width = quoteFieldValue("quote-width");
      var thickness = quoteFieldValue("quote-thickness");
      var finish = quoteFieldValue("quote-finish");
      var leadTime = quoteFieldValue("quote-lead-time");
      var gerber = quoteFieldValue("quote-gerber");
      var email = quoteFieldValue("quote-email");
      var honeyValue = quoteForm.querySelector('input[name="_honey"]');
      honeyValue = honeyValue ? honeyValue.value : "";
      var message = [
        "Quote request from the HUAXING PCBA website.",
        "Quantity: " + quantity,
        "Layers: " + quoteSelectedText("quote-layers"),
        "Board size: " + length + " x " + width + " mm",
        "Board thickness: " + quoteSelectedText("quote-thickness"),
        "Surface finish: " + quoteSelectedText("quote-finish"),
        "Lead time: " + quoteSelectedText("quote-lead-time"),
        "Gerber files: " + quoteSelectedText("quote-gerber"),
        "Email: " + email
      ].join("\n");
      var endpoint = quoteForm.getAttribute("data-endpoint") || QUOTE_ENDPOINT;
      var submitButton = quoteForm.querySelector('button[type="submit"]');
      var originalLabel = submitButton ? submitButton.innerHTML : "";

      function setQuoteStatus(text, isError) {
        if (!quoteStatus) return;
        quoteStatus.textContent = text;
        quoteStatus.classList.toggle("form-status--error", Boolean(isError));
      }

      function restoreQuoteButton() {
        if (!submitButton) return;
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = originalLabel;
      }

      if (quoteSending) return;
      quoteSending = true;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
        submitButton.textContent = "Sending…";
      }
      setQuoteStatus("Sending your quote request…", false);

      var emailRequest = fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: quoteSenderName,
          email: email,
          phone: "Not provided",
          company: "",
          message: message,
          quantity: quantity,
          layers: layers,
          board_size_mm: length + " x " + width,
          board_thickness_mm: thickness,
          surface_finish: finish,
          lead_time: leadTime,
          gerber_files: gerber,
          _replyto: email,
          _subject: (quoteForm.getAttribute("data-subject") || "New quote request") + " — " + email,
          _template: "table",
          _captcha: "false",
          _honey: honeyValue
        })
      })
        .then(function (response) {
          return response.text().then(function (text) {
            var data = {};
            try {
              data = JSON.parse(text);
            } catch (error) {
              data = {};
            }
            if (
              !response.ok ||
              data.success === false ||
              data.success === "false"
            ) {
              throw new Error((data && data.message) || "Submission failed");
            }
            return true;
          });
        })
        .catch(function () {
          return false;
        });

      var classRequest = fetch(QUOTE_CLASS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          source: QUOTE_SOURCE,
          name: quoteSenderName,
          email: email,
          company: "",
          message: message,
          site_url: location.origin,
          page: location.pathname,
          _honey: honeyValue
        })
      }).then(function (response) {
        return response.json();
      });

      Promise.all([emailRequest, classRequest])
        .then(function (results) {
          var classResult = results[1];
          if (classResult && classResult.success) {
            if (!results[0] && window.console) {
              console.warn("Quote email could not be sent, but the class record succeeded.");
            }
            setQuoteStatus("Thank you — your quote request has been received. If you have files, email them to 2510763805@qq.com.", false);
            quoteForm.reset();
            quoteForm.dataset.attempted = "false";
            quoteFields.forEach(function (field) {
              quoteSetError(field, "");
            });
            if (quoteSummary) quoteSummary.hidden = true;
            if (quoteSummaryList) quoteSummaryList.textContent = "";
            if (quoteStatus) quoteStatus.focus();
          } else {
            setQuoteStatus(
              (classResult && classResult.message) ||
                "Please complete the required board specs and email.",
              true
            );
          }
        })
        .catch(function () {
          setQuoteStatus("Network error — please try again.", true);
        })
        .then(function () {
          quoteSending = false;
          restoreQuoteButton();
        });
    });
  }
  /* ---------- Industries filter ---------- */
  var industryFilters = doc.querySelector("[data-industry-filters]");

  if (industryFilters) {
    var industryFilterButtons = Array.prototype.slice.call(
      industryFilters.querySelectorAll(".industry-filter")
    );
    var industryCards = Array.prototype.slice.call(
      doc.querySelectorAll("#industry-grid .industry-card")
    );
    var industryFilterStatus = doc.getElementById("industry-filter-status");

    var applyIndustryFilter = function (filter) {
      var activeFilter = filter || "all";
      var activeButton = null;

      industryFilterButtons.forEach(function (button) {
        var isActive = button.getAttribute("data-filter") === activeFilter;
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
        if (isActive) activeButton = button;
      });

      var shown = 0;

      industryCards.forEach(function (card) {
        var tags = " " + (card.getAttribute("data-industry-tags") || "") + " ";
        var matches = activeFilter === "all" || tags.indexOf(" " + activeFilter + " ") !== -1;
        card.hidden = !matches;
        if (matches) shown += 1;
      });

      if (industryFilterStatus) {
        if (activeFilter === "all") {
          industryFilterStatus.textContent = "Showing all " + shown + " industries.";
        } else {
          var label = activeButton ? activeButton.textContent.trim() : activeFilter;
          industryFilterStatus.textContent =
            "Showing " + shown + " of " + industryCards.length + " industries for " + label + ".";
        }
      }
    };

    industryFilters.hidden = false;

    industryFilterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyIndustryFilter(button.getAttribute("data-filter"));
      });
    });

    applyIndustryFilter("all");
  }
})();
