const pricingData = {
  website: {
    title: "Website Development",
    description: "Build a professional online presence for your business.",
    plans: [
      {
        name: "Starter",
        price: "$499",
        best: "Small businesses",
        features: [
          "Up to 5 pages",
          "Mobile friendly",
          "Contact form",
          "Basic Google setup",
          "7-day bug support",
          "5–7 day delivery",
        ],
      },
      {
        name: "Business",
        price: "$999",
        best: "Growing businesses",
        recommended: true,
        features: [
          "Up to 12 pages",
          "Custom design",
          "Contact form",
          "Standard Google setup",
          "Content management",
          "15-day bug support",
          "10–15 day delivery",
        ],
      },
      {
        name: "Premium",
        price: "$1,999",
        best: "Established businesses",
        features: [
          "Up to 20 pages",
          "Custom design",
          "Advanced Google setup",
          "Contact form",
          "Content management",
          "30-day bug support",
          "25–35 day delivery",
        ],
      },
    ],
    rows: [
      ["Website pages", ["Up to 5", "Up to 12", "Up to 20"]],
      ["Mobile friendly", ["✓", "✓", "✓"]],
      ["Contact form", ["✓", "✓", "✓"]],
      ["Custom design", ["Limited", "✓", "✓"]],
      ["Google search setup", ["Basic", "Standard", "Advanced"]],
      ["Content management", ["—", "Optional", "✓"]],
      ["Bug support", ["7 days", "15 days", "30 days"]],
      ["Estimated delivery", ["5–7 days", "10–15 days", "25–35 days"]],
    ],
  },
  ecommerce: {
    title: "E-Commerce Development",
    description: "Start selling your products online.",
    plans: [
      {
        name: "Starter",
        price: "$999",
        best: "New online stores",
        features: [
          "Up to 20 products",
          "Shopping cart",
          "Online payments",
          "Order management",
          "Basic stock tools",
          "10–15 day delivery",
        ],
      },
      {
        name: "Business",
        price: "$2,499",
        best: "Growing stores",
        recommended: true,
        features: [
          "Up to 100 products",
          "Shopping cart",
          "Online payments",
          "Order management",
          "Stock management",
          "Discount coupons",
          "20–30 day delivery",
        ],
      },
      {
        name: "Premium",
        price: "$4,999",
        best: "Established stores",
        features: [
          "Up to 500 products",
          "Shopping cart",
          "Online payments",
          "Order management",
          "Advanced stock tools",
          "Discount coupons",
          "40–60 day delivery",
        ],
      },
    ],
    rows: [
      ["Products", ["Up to 20", "Up to 100", "Up to 500"]],
      ["Shopping cart", ["✓", "✓", "✓"]],
      ["Online payments", ["✓", "✓", "✓"]],
      ["Order management", ["✓", "✓", "✓"]],
      ["Stock management", ["Basic", "✓", "Advanced"]],
      ["Discount coupons", ["—", "✓", "✓"]],
      ["Tool integrations", ["—", "Limited", "✓"]],
      ["Estimated delivery", ["10–15 days", "20–30 days", "40–60 days"]],
    ],
  },
  application: {
    title: "Web Application Development",
    description:
      "Simplify your daily business operations with custom software.",
    plans: [
      {
        name: "Starter",
        price: "$1,499",
        best: "Simple tools",
        features: [
          "User login",
          "Data management",
          "Basic dashboard",
          "Limited permissions",
          "15–25 day delivery",
        ],
      },
      {
        name: "Business",
        price: "$3,999",
        best: "Growing teams",
        recommended: true,
        features: [
          "User login",
          "Data management",
          "Custom dashboard",
          "User permissions",
          "Limited integrations",
          "30–50 day delivery",
        ],
      },
      {
        name: "Premium",
        price: "$7,999",
        best: "Complex operations",
        features: [
          "User login",
          "Data management",
          "Advanced dashboard",
          "Full permissions",
          "External integrations",
          "Advanced reports",
          "60–90+ day delivery",
        ],
      },
    ],
    rows: [
      ["User login", ["✓", "✓", "✓"]],
      ["Data management", ["✓", "✓", "✓"]],
      ["Business dashboard", ["Basic", "Custom", "Advanced"]],
      ["User permissions", ["Limited", "✓", "Full"]],
      ["Tool integrations", ["—", "Limited", "✓"]],
      ["Reports & analytics", ["—", "Basic", "Advanced"]],
      ["Estimated delivery", ["15–25 days", "30–50 days", "60–90+ days"]],
    ],
  },
  maintenance: {
    title: "Maintenance & Support",
    description: "Keep your website updated and running smoothly.",
    plans: [
      {
        name: "Starter",
        price: "$99",
        period: "/month",
        best: "Basic upkeep",
        features: [
          "Bug fixes",
          "Security updates",
          "Weekly backups",
          "Content updates",
          "2 hours support",
        ],
      },
      {
        name: "Business",
        price: "$249",
        period: "/month",
        best: "Regular updates",
        recommended: true,
        features: [
          "Bug fixes",
          "Security updates",
          "Daily backups",
          "Content updates",
          "Speed optimization",
          "6 hours support",
        ],
      },
      {
        name: "Premium",
        price: "$499",
        period: "/month",
        best: "Priority support",
        features: [
          "Bug fixes",
          "Security updates",
          "Daily backups",
          "Content updates",
          "Speed optimization",
          "15 hours support",
        ],
      },
    ],
    rows: [
      ["Bug fixes", ["✓", "✓", "✓"]],
      ["Security updates", ["✓", "✓", "✓"]],
      ["Website backup", ["Weekly", "Daily", "Daily"]],
      ["Content updates", ["✓", "✓", "✓"]],
      ["Speed optimization", ["—", "✓", "✓"]],
      ["Monthly support", ["2 hours", "6 hours", "15 hours"]],
    ],
  },
};

const intro = document.querySelector("#plan-intro");
const grid = document.querySelector("#plan-grid");
const compareButton = document.querySelector("#compare-button");
const comparison = document.querySelector("#comparison");
const tabs = [...document.querySelectorAll("[data-tab]")];

function renderPricing(key) {
  if (!pricingData[key] || !intro || !grid) return;

  const data = pricingData[key];
  intro.innerHTML = `<h2>${data.title}</h2><p>${data.description}</p>`;
  grid.innerHTML = data.plans
    .map(
      (plan) => `
    <article class="plan-card${plan.recommended ? " recommended" : ""}">
      ${plan.recommended ? '<span class="recommended-badge">Recommended</span>' : ""}
      <p class="plan-name">${plan.name}</p>
      <p class="starting">Starting price</p>
      <div class="plan-price">${plan.price}<small>${plan.period || ""}</small></div>
      <p class="plan-best">Best for: ${plan.best}</p>
      <ul>${plan.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
      <a class="button ${plan.recommended ? "button-primary" : "button-outline"} button-block" href="tel:+917355493869">${key === "maintenance" ? "Choose plan" : "Get started"} <span>→</span></a>
    </article>
  `,
    )
    .join("");

  if (compareButton && comparison) {
    compareButton.setAttribute("aria-expanded", "false");
    comparison.hidden = true;
    comparison.innerHTML = `
      <table>
        <thead><tr><th>Feature</th>${data.plans.map((plan) => `<th>${plan.name}</th>`).join("")}</tr></thead>
        <tbody>${data.rows.map((row) => `<tr><td>${row[0]}</td>${row[1].map((value) => `<td>${value}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    `;
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
    renderPricing(tab.dataset.tab);
    history.replaceState(null, "", `#${tab.dataset.tab}`);
  });
});

compareButton?.addEventListener("click", () => {
  const open = compareButton.getAttribute("aria-expanded") === "true";
  compareButton.setAttribute("aria-expanded", String(!open));
  comparison.hidden = open;
});

const hash = location.hash.replace("#", "");
const initialTab = pricingData[hash] ? hash : "website";
renderPricing(initialTab);
tabs.forEach((tab) =>
  tab.setAttribute("aria-selected", String(tab.dataset.tab === initialTab)),
);
