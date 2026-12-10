"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const toast = document.querySelector(".toast");

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks?.classList.toggle("is-open", !isExpanded);
});

navItems.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const roles = ["Java Developer", "Full Stack Developer", "Problem Solver", "Software Developer"];
const roleElement = document.querySelector(".role-rotator");
let roleIndex = 0;
if (roleElement && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.animate(
      [{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 280, easing: "ease-out" }
    );
    roleElement.textContent = roles[roleIndex];
  }, 2600);
}

let toastTimeout;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 4800);
}

document.querySelectorAll(".resume-trigger").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Resume PDF coming soon. Add Nayeem_Basha_Resume.pdf to assets/resume/ when it’s ready.");
  });
});

document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const network = link.querySelector("strong")?.textContent || "Social";
    showToast(`${network} profile link has not been provided yet.`);
  });
});

const contactForm = document.querySelector(".contact-form");
if (contactForm instanceof HTMLFormElement) {
  const emailInput = contactForm.elements.namedItem("email");
  const messageInput = contactForm.elements.namedItem("message");
  const formStatus = contactForm.querySelector(".form-status");

  if (emailInput instanceof HTMLInputElement && messageInput instanceof HTMLTextAreaElement) {
    emailInput.addEventListener("input", () => emailInput.setCustomValidity(""));

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      emailInput.setCustomValidity("");

      if (!emailInput.value.trim()) {
        emailInput.setCustomValidity("Please enter your email address.");
      } else if (!emailInput.validity.valid) {
        emailInput.setCustomValidity("Please enter a valid email address.");
      }

      if (!contactForm.reportValidity()) {
        if (formStatus) formStatus.textContent = "Check your email address and message, then try again.";
        return;
      }

      const recipient = contactForm.dataset.recipient;
      if (!recipient) {
        throw new Error("Contact form recipient is not configured.");
      }

      const subject = encodeURIComponent("Portfolio contact");
      const body = encodeURIComponent(`Reply to: ${emailInput.value.trim()}\n\n${messageInput.value.trim()}`);
      if (formStatus) formStatus.textContent = "Opening your email app to send this message.";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
