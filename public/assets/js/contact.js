const contactForm = document.querySelector("#contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const form = new FormData(contactForm);
  const payload = new URLSearchParams({
    "entry.499139710": String(form.get("name") || "").trim(),
    "entry.146996180": String(form.get("phone") || "").trim(),
    "entry.497492353": String(form.get("email") || "").trim(),
    "entry.1544055141": String(form.get("service") || "").trim(),
    "entry.1519117807": String(form.get("message") || "").trim(),
  });
  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  fetch(
    "https://docs.google.com/forms/d/e/1FAIpQLSevOHiCww8dTQr0vl6kCKRCpPDsWKcaCWbQMgOleWUB5TjaMw/formResponse",
    {
      method: "POST",
      mode: "no-cors",
      body: payload,
    },
  ).finally(() => {
    contactForm.reset();
    submitButton.disabled = false;
    submitButton.innerHTML = "Inquiry sent <span>✓</span>";
    window.setTimeout(() => {
      submitButton.innerHTML = "Send inquiry <span>→</span>";
    }, 3000);
  });
});
