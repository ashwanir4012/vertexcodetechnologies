// Shared mobile navigation
const menuButton = document.querySelector("#menu");

function setMenu(open) {
  if (!menuButton) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  document.body.classList.toggle("menu-open", open);
}

if (menuButton) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    setMenu(open);
  });

  document.querySelector(".nav-wrap")?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setMenu(false);
  });
}

// Current copyright year
const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

// Homepage WhatsApp consultation form
const leadForm = document.querySelector("#lead-form");
leadForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!leadForm.reportValidity()) return;

  const form = new FormData(leadForm);
  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const email = String(form.get("email") || "").trim();
  const service = String(form.get("service") || "").trim();
  const message = String(form.get("message") || "").trim();
  const payload = new URLSearchParams({
    "entry.499139710": name,
    "entry.146996180": phone,
    "entry.497492353": email,
    "entry.1544055141": service,
    "entry.1519117807": message,
  });
  const submitButton = leadForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Saving inquiry...";

  fetch(
    "https://docs.google.com/forms/d/e/1FAIpQLSevOHiCww8dTQr0vl6kCKRCpPDsWKcaCWbQMgOleWUB5TjaMw/formResponse",
    {
      method: "POST",
      mode: "no-cors",
      body: payload,
    },
  ).finally(() => {
    leadForm.reset();
    submitButton.disabled = false;
    submitButton.innerHTML = "Inquiry sent <span>✓</span>";
    window.setTimeout(() => {
      submitButton.innerHTML = "Request a consultation <span>→</span>";
    }, 3000);
  });
});
