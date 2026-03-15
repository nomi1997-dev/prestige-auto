const premiumProductGrid = document.getElementById("premium-product-grid");
const practicalProductGrid = document.getElementById("practical-product-grid");
const homepageCardGrid = document.getElementById("homepage-card-grid");
const siteBody = document.getElementById("site-body");
const servicesSection = document.getElementById("services");
const bookingSection = document.getElementById("booking-section");
const aboutSection = document.getElementById("about");
const contactSection = document.getElementById("contact");
const t = (key) => window.siteLanguage?.translate(key) || key;
const currentLanguage = () => window.siteLanguage?.getLanguage?.() || "no";
const siteSettingsTargets = {
  brandName: document.getElementById("site-brand-name"),
  brandTagline: document.getElementById("site-brand-tagline"),
  heroEyebrow: document.getElementById("hero-eyebrow"),
  heroTitle: document.getElementById("hero-title"),
  heroIntro: document.getElementById("hero-intro"),
  heroCardEyebrow: document.getElementById("hero-card-eyebrow"),
  heroCardTitle: document.getElementById("hero-card-title"),
  heroCardBody: document.getElementById("hero-card-body"),
  heroCardStatOne: document.getElementById("hero-card-stat-one"),
  heroCardStatTwo: document.getElementById("hero-card-stat-two"),
  heroPrimaryLabel: document.getElementById("hero-primary-label"),
  heroSecondaryLabel: document.getElementById("hero-secondary-label"),
  statsOneValue: document.getElementById("stats-one-value"),
  statsOneLabel: document.getElementById("stats-one-label"),
  statsTwoValue: document.getElementById("stats-two-value"),
  statsTwoLabel: document.getElementById("stats-two-label"),
  statsThreeValue: document.getElementById("stats-three-value"),
  statsThreeLabel: document.getElementById("stats-three-label"),
  servicesEyebrow: document.getElementById("services-eyebrow"),
  servicesTitle: document.getElementById("services-title"),
  inventoryEyebrow: document.getElementById("inventory-eyebrow"),
  inventoryTitle: document.getElementById("inventory-title"),
  premiumEyebrow: document.getElementById("premium-eyebrow"),
  premiumTitle: document.getElementById("premium-title"),
  practicalEyebrow: document.getElementById("practical-eyebrow"),
  practicalTitle: document.getElementById("practical-title"),
  bookingEyebrow: document.getElementById("booking-eyebrow"),
  bookingListTitle: document.getElementById("booking-list-title"),
  bookingNoteHeading: document.getElementById("booking-note-heading"),
  bookingNoteBody: document.getElementById("booking-note-body"),
  aboutEyebrow: document.getElementById("about-eyebrow"),
  aboutTitle: document.getElementById("about-title"),
  aboutBody: document.getElementById("about-body"),
  aboutNoteHeading: document.getElementById("about-note-heading"),
  aboutNoteBody: document.getElementById("about-note-body"),
  contactEyebrow: document.getElementById("contact-eyebrow"),
  contactTitle: document.getElementById("contact-title"),
  contactBody: document.getElementById("contact-body")
};
const localizedSettingKeys = [
  "brandName",
  "brandTagline",
  "heroEyebrow",
  "heroTitle",
  "heroIntro",
  "heroCardEyebrow",
  "heroCardTitle",
  "heroCardBody",
  "heroCardStatOne",
  "heroCardStatTwo",
  "heroPrimaryLabel",
  "heroSecondaryLabel",
  "statsOneValue",
  "statsOneLabel",
  "statsTwoValue",
  "statsTwoLabel",
  "statsThreeValue",
  "statsThreeLabel",
  "servicesEyebrow",
  "servicesTitle",
  "inventoryEyebrow",
  "inventoryTitle",
  "premiumEyebrow",
  "premiumTitle",
  "practicalEyebrow",
  "practicalTitle",
  "bookingEyebrow",
  "bookingListTitle",
  "bookingNoteHeading",
  "bookingNoteBody",
  "aboutEyebrow",
  "aboutTitle",
  "aboutBody",
  "aboutNoteHeading",
  "aboutNoteBody",
  "contactEyebrow",
  "contactTitle",
  "contactBody"
];

const runningFromFile = window.location.protocol === "file:";

const formatCurrency = (value) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(value);

const showInventoryMessage = (text) => {
  premiumProductGrid.innerHTML = `<p>${text}</p>`;
  practicalProductGrid.innerHTML = "";
};

const renderCarCard = (car) => `
  <a class="product-link" href="car-details.html?car=${car.id}"><div class="product-visual ${car.accent}"></div></a>
  <div class="product-meta"><span>${car.meta[0] || ""}</span><span>${car.meta[1] || ""}</span></div>
  <h3><a href="car-details.html?car=${car.id}">${car.name}</a></h3>
  <p>${car.summary}</p>
  <div class="product-footer">
    <span>${formatCurrency(car.price)}</span>
    <div class="product-actions">
      <a class="button secondary" href="car-details.html?car=${car.id}">${t("viewCar")}</a>
      <a class="button primary" href="car-details.html?car=${car.id}">${t("bookTestDrive")}</a>
    </div>
  </div>
`;

const renderCarGroup = (grid, cars, emptyText) => {
  grid.innerHTML = "";

  if (cars.length === 0) {
    grid.innerHTML = `<p>${emptyText}</p>`;
    return;
  }

  cars.forEach((car) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = renderCarCard(car);
    grid.appendChild(card);
  });
};

const renderInventory = (cars) => {
  if (cars.length === 0) {
    showInventoryMessage(t("noCarsAvailable"));
    return;
  }

  const premiumCars = cars.filter((car) => car.category === "premium");
  const practicalCars = cars.filter((car) => car.category !== "premium");

  renderCarGroup(premiumProductGrid, premiumCars, t("noPremiumCars"));
  renderCarGroup(practicalProductGrid, practicalCars, t("noPracticalCars"));
};

const renderHomepageCards = (cards) => {
  homepageCardGrid.innerHTML = "";

  if (cards.length === 0) {
    homepageCardGrid.innerHTML = `<p>${t("homepageCardsEmpty")}</p>`;
    return;
  }

  cards.forEach((card) => {
    const localizedCard = currentLanguage() === "no"
      ? {
        ...card,
        eyebrow: card.eyebrowNo || card.eyebrow,
        title: card.titleNo || card.title,
        body: card.bodyNo || card.body,
        items: card.itemsNo || card.items,
        linkLabel: card.linkLabelNo || card.linkLabel
      }
      : card;
    const article = document.createElement("article");
    article.className = `category-card ${localizedCard.theme}`;
    article.innerHTML = `
      <span class="tag">${localizedCard.eyebrow}</span>
      <h3>${localizedCard.title}</h3>
      <p>${localizedCard.body}</p>
      <ul>
        ${localizedCard.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <a href="${localizedCard.linkHref}">${localizedCard.linkLabel}</a>
    `;
    homepageCardGrid.appendChild(article);
  });
};

const loadInventory = async () => {
  if (runningFromFile) {
    showInventoryMessage(t("inventoryFileMode"));
    return;
  }

  const response = await fetch("/api/cars");

  if (!response.ok) {
    showInventoryMessage(t("inventoryLoadError"));
    return;
  }

  renderInventory(await response.json());
};

const loadHomepageCards = async () => {
  if (runningFromFile) {
    homepageCardGrid.innerHTML = "";
    return;
  }

  const response = await fetch("/api/homepage-cards");

  if (!response.ok) {
    homepageCardGrid.innerHTML = `<p>${t("homepageCardsError")}</p>`;
    return;
  }

  renderHomepageCards(await response.json());
};

const loadSiteSettings = async () => {
  if (runningFromFile) {
    return;
  }

  const response = await fetch("/api/site-settings");

  if (!response.ok) {
    return;
  }

  const settings = await response.json();
  const resolvedSettings = { ...settings };

  if (currentLanguage() === "no") {
    localizedSettingKeys.forEach((key) => {
      const norwegianKey = `${key}No`;

      if (settings[norwegianKey]) {
        resolvedSettings[key] = settings[norwegianKey];
      }
    });
  }

  Object.entries(siteSettingsTargets).forEach(([key, node]) => {
    if (!node || !resolvedSettings[key]) {
      return;
    }

    node.textContent = resolvedSettings[key];
  });

  if (resolvedSettings.brandName) {
    document.title = resolvedSettings.brandName;
  }

  if (resolvedSettings.accentColor) {
    document.documentElement.style.setProperty("--accent", resolvedSettings.accentColor);
  }

  if (resolvedSettings.contentMaxWidth) {
    document.documentElement.style.setProperty("--content-width", `${resolvedSettings.contentMaxWidth}px`);
  }

  if (resolvedSettings.sectionGap) {
    document.documentElement.style.setProperty("--section-gap", `${resolvedSettings.sectionGap}px`);
  }

  if (resolvedSettings.cardRadius) {
    document.documentElement.style.setProperty("--card-radius", `${resolvedSettings.cardRadius}px`);
  }

  if (resolvedSettings.cardPadding) {
    document.documentElement.style.setProperty("--card-padding", `${resolvedSettings.cardPadding}px`);
    document.documentElement.style.setProperty("--hero-padding", `${Number(resolvedSettings.cardPadding) * 2}px`);
  }

  if (resolvedSettings.heroTitleSize) {
    document.documentElement.style.setProperty("--hero-title-size", `${resolvedSettings.heroTitleSize}rem`);
  }

  if (resolvedSettings.bodyTextSize) {
    document.documentElement.style.setProperty("--body-text-size", `${resolvedSettings.bodyTextSize}rem`);
  }

  if (resolvedSettings.heroLayout) {
    siteBody.dataset.heroLayout = resolvedSettings.heroLayout;
  }

  siteBody.dataset.backgroundStyle = resolvedSettings.backgroundStyle || "soft";
  siteBody.dataset.surfaceStyle = resolvedSettings.surfaceStyle || "glass";
  siteBody.dataset.buttonStyle = resolvedSettings.buttonStyle || "rounded";

  servicesSection.hidden = resolvedSettings.showServicesSection === "false";
  bookingSection.hidden = resolvedSettings.showBookingSection === "false";
  aboutSection.hidden = resolvedSettings.showAboutSection === "false";
  contactSection.hidden = resolvedSettings.showContactSection === "false";
};

loadSiteSettings().catch(() => {});
loadHomepageCards().catch(() => {
  homepageCardGrid.innerHTML = `<p>${t("homepageCardsError")}</p>`;
});
loadInventory().catch(() => {
  showInventoryMessage(t("inventoryLoadError"));
});

window.addEventListener("site-language-change", () => {
  loadSiteSettings().catch(() => {});
  loadHomepageCards().catch(() => {
    homepageCardGrid.innerHTML = `<p>${t("homepageCardsError")}</p>`;
  });
  loadInventory().catch(() => {
    showInventoryMessage(t("inventoryLoadError"));
  });
});
