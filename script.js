(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* 1. Mobile menu toggle: button is created by JS, so no HTML change is needed */
  var nav = document.querySelector("nav");
  var navBox = document.querySelector(".nav-container");
  if (nav && navBox) {
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "menu-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "site-menu");
    toggle.textContent = "Menu";
    navBox.id = "site-menu";
    nav.insertBefore(toggle, navBox);
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* 2. Back-to-top floating button, shown after scrolling down */
  var topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "back-to-top";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.textContent = "\u2191";
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  function toggleTop() {
    topBtn.classList.toggle("show", window.scrollY > 300);
  }
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();

  /* 3. Cards fade in as they scroll into view */
  var cards = document.querySelectorAll(".card");
  if ("IntersectionObserver" in window && cards.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach(function (c) { c.classList.add("reveal"); io.observe(c); });
  }

  /* 4. Contact form: live validation and friendly messages */
  var form = document.querySelector("form");
  if (form) {
    var status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("role", "status");
    form.appendChild(status);

    form.addEventListener("submit", function (e) {
      var name = form.querySelector("#fullname");
      var email = form.querySelector("#email");
      var msg = form.querySelector("#message");
      var problems = [];
      if (!name.value.trim()) problems.push("Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) problems.push("Please enter a valid email address.");
      if (msg.value.trim().length < 10) problems.push("Message should be at least 10 characters.");
      e.preventDefault();
      if (problems.length) {
        status.className = "form-status error";
        status.textContent = problems.join(" ");
      } else {
        status.className = "form-status success";
        status.textContent = "Thank you, " + name.value.trim() + "! Your message is ready to send.";
        form.reset();
      }
    });
  }

  /* 5. Footer year updates automatically */
  var yearEls = document.querySelectorAll("[data-year]");
  yearEls.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();