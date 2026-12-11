document.documentElement.classList.add("js");

// --- Mobile navigation ------------------------------------------------------
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

function closeNavigation() {
  if (!navToggle || !nav) return;
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Ouvrir le menu");
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });
}

// --- Reveal animations ------------------------------------------------------
const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((element) => observer.observe(element));
}

// --- Adhesion form ----------------------------------------------------------
const adhesionForm = document.getElementById("adhesion-form");
const adhesionMessage = document.getElementById("adhesion-message");
const successMessage = "Merci, votre demande a été reçue. Le Bureau vous contactera.";

function setMessage(text, type) {
  if (!adhesionMessage) return;
  adhesionMessage.textContent = text;
  adhesionMessage.classList.toggle("is-success", type === "success");
  adhesionMessage.classList.toggle("is-error", type === "error");
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

if (adhesionForm) {
  adhesionForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setMessage("", "");

    const requiredNames = ["nom", "prenom", "ville", "pays"];
    let valid = true;

    requiredNames.forEach((name) => {
      const field = adhesionForm.elements[name];
      if (!field) return;

      const isEmpty = !String(field.value || "").trim();
      field.setAttribute("aria-invalid", String(isEmpty));
      if (isEmpty) valid = false;
    });

    const emailField = adhesionForm.elements.email;
    if (emailField) {
      const email = String(emailField.value || "").trim();
      const emailInvalid = Boolean(email) && !isValidEmail(email);
      emailField.setAttribute("aria-invalid", String(emailInvalid));
      if (emailInvalid) valid = false;
    }

    if (!valid) {
      setMessage("Merci de remplir les champs obligatoires et de vérifier l'email.", "error");
      return;
    }

    const submitButton = adhesionForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.textContent : "";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Envoi en cours...";
    }

    try {
      const formData = Object.fromEntries(new FormData(adhesionForm).entries());
      const response = await fetch("/api/adhesion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Votre demande n'a pas pu être envoyée.");
      }

      setMessage(result.message || successMessage, "success");
      adhesionForm.reset();
      adhesionForm.querySelectorAll("[aria-invalid]").forEach((field) => {
        field.setAttribute("aria-invalid", "false");
      });
    } catch (error) {
      console.error(error);
      setMessage(
        error.message || "Votre demande n'a pas pu être envoyée. Réessayez ou contactez le Bureau.",
        "error"
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText || "Envoyer ma demande";
      }
    }
  });
}
