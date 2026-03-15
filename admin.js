const slotList = document.getElementById("slot-list");
const bookingList = document.getElementById("booking-list");
const bidList = document.getElementById("bid-list");
const slotForm = document.getElementById("slot-form");
const slotCar = document.getElementById("slot-car");
const slotFilter = document.getElementById("slot-filter");
const loginForm = document.getElementById("login-form");
const loginPanel = document.getElementById("login-panel");
const adminPanel = document.getElementById("admin-panel");
const adminSlotsPanel = document.getElementById("admin-slots-panel");
const siteSettingsPanel = document.getElementById("site-settings-panel");
const carsPanel = document.getElementById("cars-panel");
const homepageCardsPanel = document.getElementById("homepage-cards-panel");
const adminNav = document.getElementById("admin-nav");
const message = document.getElementById("admin-message");
const loginMessage = document.getElementById("login-message");
const logoutButton = document.getElementById("logout-button");
const siteSettingsForm = document.getElementById("site-settings-form");
const settingsMessage = document.getElementById("settings-message");
const carForm = document.getElementById("car-form");
const carList = document.getElementById("car-list");
const carMessage = document.getElementById("car-message");
const carResetButton = document.getElementById("car-reset-button");
const carIdInput = document.getElementById("car-id");
const carSubmitButton = document.getElementById("car-submit-button");
const homepageCardForm = document.getElementById("homepage-card-form");
const homepageCardList = document.getElementById("homepage-card-list");
const homepageCardMessage = document.getElementById("homepage-card-message");
const homepageCardResetButton = document.getElementById("homepage-card-reset-button");
const homepageCardIdInput = document.getElementById("homepage-card-id");
const homepageCardSubmitButton = document.getElementById("homepage-card-submit-button");
const homepageCardNewButton = document.getElementById("homepage-card-new-button");
const adminMenuToggle = document.getElementById("admin-menu-toggle");
const adminMenuClose = document.getElementById("admin-menu-close");
const adminNavOverlay = document.getElementById("admin-nav-overlay");
const panelButtons = [...document.querySelectorAll("[data-admin-panel-target]")];
const adminPanels = [adminPanel, siteSettingsPanel, carsPanel, homepageCardsPanel, adminSlotsPanel];
const overviewActiveCars = document.getElementById("overview-active-cars");
const overviewHiddenCars = document.getElementById("overview-hidden-cars");
const overviewPendingBids = document.getElementById("overview-pending-bids");
const overviewBookings = document.getElementById("overview-bookings");
const overviewOpenSlots = document.getElementById("overview-open-slots");
const overviewHomepageCards = document.getElementById("overview-homepage-cards");
const adminText = {
  allCars: "Alle biler",
  allCarsHidden: "Skjult",
  open: "Ledig",
  bookedBy: "Booket av",
  delete: "Slett",
  noBookings: "Ingen bookinger ennå.",
  noBids: "Ingen bud ennå.",
  noCars: "Ingen biler er lagt til ennå.",
  noHomepageCards: "Ingen forsidekort er lagt til ennå.",
  noNotes: "Ingen notater.",
  status: "Status",
  accepted: "Godkjent",
  rejected: "Avslått",
  pending: "Venter",
  bidAmount: "Bud",
  writeCustomerMessage: "Skriv meldingen du vil sende til kunden",
  acceptBid: "Godkjenn bud",
  rejectBid: "Avslå bud",
  emailCustomer: "Send e-post",
  visibleOnWebsite: "Vises på nettsiden",
  hiddenOnWebsite: "Skjult fra nettsiden",
  edit: "Rediger",
  hide: "Skjul",
  show: "Vis",
  couldNotAddSlot: "Kunne ikke legge til tidspunkt.",
  couldNotSaveWebsiteContent: "Kunne ikke lagre innholdet på forsiden.",
  couldNotDeleteCar: "Kunne ikke slette bilen.",
  carDeleted: "Bil slettet.",
  couldNotUpdateHomepageCardVisibility: "Kunne ikke oppdatere synlighet for forsidekort.",
  homepageCardHidden: "Forsidekort skjult.",
  homepageCardShown: "Forsidekort vist.",
  couldNotDeleteHomepageCard: "Kunne ikke slette forsidekort.",
  homepageCardDeleted: "Forsidekort slettet.",
  couldNotUpdateBid: "Kunne ikke oppdatere budet.",
  bidAccepted: "Bud godkjent. Bruk e-postknappen i kortet hvis du vil sende svaret nå.",
  bidRejected: "Bud avslått. Bruk e-postknappen i kortet hvis du vil sende svaret nå.",
  couldNotDeleteSlot: "Kunne ikke slette tidspunktet.",
  slotRemoved: "Tidspunkt slettet.",
  defaultLogin: "Standard admin-login: brukernavn admin, passord change-me-now",
  couldNotLoadAdminSession: "Kunne ikke laste admin-økten."
};
const clearableFieldTypes = new Set(["text", "number", "email", "tel", "password", "search", "url"]);

const settingsFields = {
  brandName: document.getElementById("setting-brand-name"),
  brandTagline: document.getElementById("setting-brand-tagline"),
  brandNameNo: document.getElementById("setting-brand-name-no"),
  brandTaglineNo: document.getElementById("setting-brand-tagline-no"),
  heroEyebrow: document.getElementById("setting-hero-eyebrow"),
  heroTitle: document.getElementById("setting-hero-title"),
  heroIntro: document.getElementById("setting-hero-intro"),
  heroEyebrowNo: document.getElementById("setting-hero-eyebrow-no"),
  heroTitleNo: document.getElementById("setting-hero-title-no"),
  heroIntroNo: document.getElementById("setting-hero-intro-no"),
  heroCardEyebrow: document.getElementById("setting-hero-card-eyebrow"),
  heroCardTitle: document.getElementById("setting-hero-card-title"),
  heroCardBody: document.getElementById("setting-hero-card-body"),
  heroCardStatOne: document.getElementById("setting-hero-card-stat-one"),
  heroCardStatTwo: document.getElementById("setting-hero-card-stat-two"),
  heroCardEyebrowNo: document.getElementById("setting-hero-card-eyebrow-no"),
  heroCardTitleNo: document.getElementById("setting-hero-card-title-no"),
  heroCardBodyNo: document.getElementById("setting-hero-card-body-no"),
  heroCardStatOneNo: document.getElementById("setting-hero-card-stat-one-no"),
  heroCardStatTwoNo: document.getElementById("setting-hero-card-stat-two-no"),
  accentColor: document.getElementById("setting-accent-color"),
  heroLayout: document.getElementById("setting-hero-layout"),
  showServicesSection: document.getElementById("setting-show-services"),
  showBookingSection: document.getElementById("setting-show-booking"),
  showAboutSection: document.getElementById("setting-show-about"),
  showContactSection: document.getElementById("setting-show-contact"),
  heroPrimaryLabel: document.getElementById("setting-hero-primary-label"),
  heroSecondaryLabel: document.getElementById("setting-hero-secondary-label"),
  heroPrimaryLabelNo: document.getElementById("setting-hero-primary-label-no"),
  heroSecondaryLabelNo: document.getElementById("setting-hero-secondary-label-no"),
  statsOneValue: document.getElementById("setting-stats-one-value"),
  statsOneLabel: document.getElementById("setting-stats-one-label"),
  statsTwoValue: document.getElementById("setting-stats-two-value"),
  statsTwoLabel: document.getElementById("setting-stats-two-label"),
  statsThreeValue: document.getElementById("setting-stats-three-value"),
  statsThreeLabel: document.getElementById("setting-stats-three-label"),
  statsOneValueNo: document.getElementById("setting-stats-one-value-no"),
  statsOneLabelNo: document.getElementById("setting-stats-one-label-no"),
  statsTwoValueNo: document.getElementById("setting-stats-two-value-no"),
  statsTwoLabelNo: document.getElementById("setting-stats-two-label-no"),
  statsThreeValueNo: document.getElementById("setting-stats-three-value-no"),
  statsThreeLabelNo: document.getElementById("setting-stats-three-label-no"),
  servicesEyebrow: document.getElementById("setting-services-eyebrow"),
  servicesTitle: document.getElementById("setting-services-title"),
  servicesEyebrowNo: document.getElementById("setting-services-eyebrow-no"),
  inventoryEyebrow: document.getElementById("setting-inventory-eyebrow"),
  inventoryTitle: document.getElementById("setting-inventory-title"),
  inventoryEyebrowNo: document.getElementById("setting-inventory-eyebrow-no"),
  premiumEyebrow: document.getElementById("setting-premium-eyebrow"),
  premiumTitle: document.getElementById("setting-premium-title"),
  premiumEyebrowNo: document.getElementById("setting-premium-eyebrow-no"),
  premiumTitleNo: document.getElementById("setting-premium-title-no"),
  practicalEyebrow: document.getElementById("setting-practical-eyebrow"),
  practicalTitle: document.getElementById("setting-practical-title"),
  practicalEyebrowNo: document.getElementById("setting-practical-eyebrow-no"),
  practicalTitleNo: document.getElementById("setting-practical-title-no"),
  bookingEyebrow: document.getElementById("setting-booking-eyebrow"),
  bookingListTitle: document.getElementById("setting-booking-list-title"),
  bookingNoteHeading: document.getElementById("setting-booking-note-heading"),
  bookingNoteBody: document.getElementById("setting-booking-note-body"),
  servicesTitleNo: document.getElementById("setting-services-title-no"),
  bookingEyebrowNo: document.getElementById("setting-booking-eyebrow-no"),
  inventoryTitleNo: document.getElementById("setting-inventory-title-no"),
  bookingListTitleNo: document.getElementById("setting-booking-list-title-no"),
  bookingNoteHeadingNo: document.getElementById("setting-booking-note-heading-no"),
  bookingNoteBodyNo: document.getElementById("setting-booking-note-body-no"),
  aboutEyebrow: document.getElementById("setting-about-eyebrow"),
  aboutTitle: document.getElementById("setting-about-title"),
  aboutBody: document.getElementById("setting-about-body"),
  aboutNoteHeading: document.getElementById("setting-about-note-heading"),
  aboutNoteBody: document.getElementById("setting-about-note-body"),
  aboutEyebrowNo: document.getElementById("setting-about-eyebrow-no"),
  aboutTitleNo: document.getElementById("setting-about-title-no"),
  aboutBodyNo: document.getElementById("setting-about-body-no"),
  aboutNoteHeadingNo: document.getElementById("setting-about-note-heading-no"),
  aboutNoteBodyNo: document.getElementById("setting-about-note-body-no"),
  contactEyebrow: document.getElementById("setting-contact-eyebrow"),
  contactTitle: document.getElementById("setting-contact-title"),
  contactBody: document.getElementById("setting-contact-body"),
  contactEyebrowNo: document.getElementById("setting-contact-eyebrow-no"),
  contactTitleNo: document.getElementById("setting-contact-title-no"),
  contactBodyNo: document.getElementById("setting-contact-body-no"),
  contentMaxWidth: document.getElementById("setting-content-max-width"),
  sectionGap: document.getElementById("setting-section-gap"),
  cardRadius: document.getElementById("setting-card-radius"),
  cardPadding: document.getElementById("setting-card-padding"),
  heroTitleSize: document.getElementById("setting-hero-title-size"),
  bodyTextSize: document.getElementById("setting-body-text-size"),
  backgroundStyle: document.getElementById("setting-background-style"),
  surfaceStyle: document.getElementById("setting-surface-style"),
  buttonStyle: document.getElementById("setting-button-style")
};
const carFields = {
  id: document.getElementById("car-id"),
  name: document.getElementById("car-name"),
  category: document.getElementById("car-category"),
  price: document.getElementById("car-price"),
  tagline: document.getElementById("car-tagline"),
  meta: document.getElementById("car-meta"),
  accent: document.getElementById("car-accent"),
  isActive: document.getElementById("car-active"),
  summary: document.getElementById("car-summary"),
  overview: document.getElementById("car-overview"),
  specs: document.getElementById("car-specs"),
  features: document.getElementById("car-features"),
  gallery: document.getElementById("car-gallery")
};
const homepageCardFields = {
  id: document.getElementById("homepage-card-id"),
  eyebrow: document.getElementById("homepage-card-eyebrow"),
  eyebrowNo: document.getElementById("homepage-card-eyebrow-no"),
  title: document.getElementById("homepage-card-title"),
  titleNo: document.getElementById("homepage-card-title-no"),
  theme: document.getElementById("homepage-card-theme"),
  linkLabel: document.getElementById("homepage-card-link-label"),
  linkLabelNo: document.getElementById("homepage-card-link-label-no"),
  linkHref: document.getElementById("homepage-card-link-href"),
  isActive: document.getElementById("homepage-card-active"),
  body: document.getElementById("homepage-card-body"),
  bodyNo: document.getElementById("homepage-card-body-no"),
  items: document.getElementById("homepage-card-items"),
  itemsNo: document.getElementById("homepage-card-items-no")
};

let editingCarId = null;
let editingHomepageCardId = null;
const mirroredSettingPairs = [
  ["brandName", "brandNameNo"],
  ["brandTagline", "brandTaglineNo"],
  ["heroEyebrow", "heroEyebrowNo"],
  ["heroTitle", "heroTitleNo"],
  ["heroIntro", "heroIntroNo"],
  ["heroCardEyebrow", "heroCardEyebrowNo"],
  ["heroCardTitle", "heroCardTitleNo"],
  ["heroCardBody", "heroCardBodyNo"],
  ["heroCardStatOne", "heroCardStatOneNo"],
  ["heroCardStatTwo", "heroCardStatTwoNo"],
  ["heroPrimaryLabel", "heroPrimaryLabelNo"],
  ["heroSecondaryLabel", "heroSecondaryLabelNo"],
  ["statsOneValue", "statsOneValueNo"],
  ["statsOneLabel", "statsOneLabelNo"],
  ["statsTwoValue", "statsTwoValueNo"],
  ["statsTwoLabel", "statsTwoLabelNo"],
  ["statsThreeValue", "statsThreeValueNo"],
  ["statsThreeLabel", "statsThreeLabelNo"],
  ["servicesEyebrow", "servicesEyebrowNo"],
  ["servicesTitle", "servicesTitleNo"],
  ["inventoryEyebrow", "inventoryEyebrowNo"],
  ["inventoryTitle", "inventoryTitleNo"],
  ["premiumEyebrow", "premiumEyebrowNo"],
  ["premiumTitle", "premiumTitleNo"],
  ["practicalEyebrow", "practicalEyebrowNo"],
  ["practicalTitle", "practicalTitleNo"],
  ["bookingEyebrow", "bookingEyebrowNo"],
  ["bookingListTitle", "bookingListTitleNo"],
  ["bookingNoteHeading", "bookingNoteHeadingNo"],
  ["bookingNoteBody", "bookingNoteBodyNo"],
  ["aboutEyebrow", "aboutEyebrowNo"],
  ["aboutTitle", "aboutTitleNo"],
  ["aboutBody", "aboutBodyNo"],
  ["aboutNoteHeading", "aboutNoteHeadingNo"],
  ["aboutNoteBody", "aboutNoteBodyNo"],
  ["contactEyebrow", "contactEyebrowNo"],
  ["contactTitle", "contactTitleNo"],
  ["contactBody", "contactBodyNo"]
];

const parseLines = (value) => (
  value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean)
);

const parseSpecs = (value) => (
  value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce((acc, item) => {
      const separatorIndex = item.indexOf(":");

      if (separatorIndex === -1) {
        return acc;
      }

      const key = item.slice(0, separatorIndex).trim();
      const specValue = item.slice(separatorIndex + 1).trim();

      if (key && specValue) {
        acc[key] = specValue;
      }

      return acc;
    }, {})
);

const populateCarForm = (car = null) => {
  if (!car) {
    editingCarId = null;
    carForm.reset();
    carIdInput.disabled = false;
    carSubmitButton.textContent = "Lagre bil";
    carMessage.hidden = true;
    return;
  }

  editingCarId = car.id;
  carFields.id.value = car.id;
  carFields.name.value = car.name;
  carFields.category.value = car.category || "practical";
  carFields.price.value = String(car.price);
  carFields.tagline.value = car.tagline;
  carFields.meta.value = car.meta.join(" | ");
  carFields.accent.value = car.accent;
  carFields.isActive.checked = Boolean(car.isActive);
  carFields.summary.value = car.summary;
  carFields.overview.value = car.overview;
  carFields.specs.value = Object.entries(car.specs).map(([key, value]) => `${key}: ${value}`).join("\n");
  carFields.features.value = car.features.join("\n");
  carFields.gallery.value = car.gallery.join("\n");
  carIdInput.disabled = true;
  carSubmitButton.textContent = "Oppdater bil";
};

const populateHomepageCardForm = (card = null) => {
  if (!card) {
    editingHomepageCardId = null;
    homepageCardForm.reset();
    homepageCardFields.isActive.checked = true;
    homepageCardIdInput.disabled = false;
    homepageCardSubmitButton.textContent = "Lagre kort";
    homepageCardMessage.hidden = true;
    return;
  }

  editingHomepageCardId = card.id;
  homepageCardFields.id.value = card.id;
  homepageCardFields.eyebrow.value = card.eyebrow;
  homepageCardFields.eyebrowNo.value = card.eyebrowNo || card.eyebrow;
  homepageCardFields.title.value = card.title;
  homepageCardFields.titleNo.value = card.titleNo || card.title;
  homepageCardFields.theme.value = card.theme;
  homepageCardFields.linkLabel.value = card.linkLabel;
  homepageCardFields.linkLabelNo.value = card.linkLabelNo || card.linkLabel;
  homepageCardFields.linkHref.value = card.linkHref;
  homepageCardFields.isActive.checked = Boolean(card.isActive);
  homepageCardFields.body.value = card.body;
  homepageCardFields.bodyNo.value = card.bodyNo || card.body;
  homepageCardFields.items.value = card.items.join("\n");
  homepageCardFields.itemsNo.value = (card.itemsNo || card.items).join("\n");
  homepageCardIdInput.disabled = true;
  homepageCardSubmitButton.textContent = "Oppdater kort";
};

const renderGroupedSlots = (slots) => {
  const selectedFilter = slotFilter.value;
  slotList.innerHTML = "";

  const visibleSlots = selectedFilter
    ? slots.filter((slot) => (slot.car_id || "") === selectedFilter)
    : slots;

  if (visibleSlots.length === 0) {
    slotList.innerHTML = "<p>No slots added yet.</p>";
    return;
  }

  const groupedSlots = visibleSlots.reduce((acc, slot) => {
    const key = slot.slot_car_name || "all-cars";
    const label = slot.slot_car_name || adminText.allCars;

    if (!acc[key]) {
      acc[key] = { label, slots: [] };
    }

    acc[key].slots.push(slot);
    return acc;
  }, {});

  Object.values(groupedSlots).forEach((group) => {
    const section = document.createElement("section");
    section.className = "admin-slot-group";
    section.innerHTML = `<h3>${group.label}</h3>`;

    group.slots.forEach((slot) => {
      const card = document.createElement("article");
      card.className = "admin-item";
      const status = slot.booked_by
        ? `<span class="admin-status booked">${adminText.bookedBy} ${slot.booked_by}</span>`
        : `<span class="admin-status open">${adminText.open}</span>`;
      const button = slot.booked_by ? "" : `<button class="button secondary" data-delete-id="${slot.id}">${adminText.delete}</button>`;
      card.innerHTML = `
        <div>
          <h3>${slot.date} kl. ${slot.time}</h3>
          <p>${status}</p>
        </div>
        ${button}
      `;
      section.appendChild(card);
    });

    slotList.appendChild(section);
  });
};

const showMessage = (element, text, isError = false) => {
  element.hidden = false;
  element.textContent = text;
  element.style.borderColor = isError ? "rgba(180, 35, 35, 0.35)" : "rgba(214, 107, 45, 0.22)";
};

const clearSettingsGroup = (group) => {
  group.querySelectorAll("input, textarea").forEach((field) => {
    if (field instanceof HTMLTextAreaElement) {
      field.value = "";
      return;
    }

    if (field instanceof HTMLInputElement && clearableFieldTypes.has(field.type)) {
      field.value = "";
    }
  });
};

const setAdminMenuOpen = (open) => {
  if (adminNav.hidden) {
    return;
  }

  adminNav.classList.toggle("is-open", open);
  adminNavOverlay.hidden = !open;
};

const showAdminPanel = (panelId) => {
  adminPanels.forEach((panel) => {
    panel.hidden = panel.id !== panelId;
  });

  panelButtons.forEach((button) => {
    const isActive = button.dataset.adminPanelTarget === panelId;
    button.classList.toggle("is-active", isActive);
  });

  setAdminMenuOpen(false);
};

const openAdminDestination = (panelId, scrollTargetId, focusTargetId) => {
  if (panelId) {
    showAdminPanel(panelId);
  }

  window.setTimeout(() => {
    if (focusTargetId) {
      const focusTarget = document.getElementById(focusTargetId);

      if (focusTarget instanceof HTMLElement) {
        focusTarget.focus();
        focusTarget.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }

    if (scrollTargetId) {
      const scrollTarget = document.getElementById(scrollTargetId);

      if (scrollTarget instanceof HTMLElement) {
        scrollTarget.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, 120);
};

mirroredSettingPairs.forEach(([sourceKey, targetKey]) => {
  const sourceField = settingsFields[sourceKey];
  const targetField = settingsFields[targetKey];

  if (!(sourceField instanceof HTMLInputElement || sourceField instanceof HTMLTextAreaElement) ||
      !(targetField instanceof HTMLInputElement || targetField instanceof HTMLTextAreaElement)) {
    return;
  }

  sourceField.addEventListener("input", () => {
    targetField.value = sourceField.value;
  });
});

[
  ["eyebrow", "eyebrowNo"],
  ["title", "titleNo"],
  ["linkLabel", "linkLabelNo"],
  ["body", "bodyNo"],
  ["items", "itemsNo"]
].forEach(([sourceKey, targetKey]) => {
  const sourceField = homepageCardFields[sourceKey];
  const targetField = homepageCardFields[targetKey];

  if (!(sourceField instanceof HTMLInputElement || sourceField instanceof HTMLTextAreaElement) ||
      !(targetField instanceof HTMLInputElement || targetField instanceof HTMLTextAreaElement)) {
    return;
  }

  sourceField.addEventListener("input", () => {
    targetField.value = sourceField.value;
  });
});

siteSettingsForm.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement) || target.dataset.clearSettingsGroup === undefined) {
    return;
  }

  const group = target.closest(".admin-settings-group");

  if (!group) {
    return;
  }

  clearSettingsGroup(group);
  showMessage(settingsMessage, "Seksjonen er tømt. Klikk lagre for å oppdatere nettsiden.");
});

const setAdminVisible = (authenticated) => {
  loginPanel.hidden = authenticated;
  adminNav.hidden = !authenticated;
  logoutButton.hidden = !authenticated;
  adminMenuToggle.hidden = !authenticated;

  if (authenticated) {
    showAdminPanel("admin-panel");
    return;
  }

  adminPanels.forEach((panel) => {
    panel.hidden = true;
  });
  adminNavOverlay.hidden = true;
};

const loadAdmin = async () => {
  const [slotsResponse, bookingsResponse, bidsResponse, settingsResponse, carsResponse, homepageCardsResponse] = await Promise.all([
    fetch("/api/admin/slots"),
    fetch("/api/admin/bookings"),
    fetch("/api/admin/bids"),
    fetch("/api/admin/site-settings"),
    fetch("/api/admin/cars"),
    fetch("/api/admin/homepage-cards")
  ]);

  if (slotsResponse.status === 401 || bookingsResponse.status === 401 || bidsResponse.status === 401 || settingsResponse.status === 401 || carsResponse.status === 401 || homepageCardsResponse.status === 401) {
    setAdminVisible(false);
    return;
  }

  const slots = await slotsResponse.json();
  const bookings = await bookingsResponse.json();
  const bids = await bidsResponse.json();
  const settings = await settingsResponse.json();
  const cars = await carsResponse.json();
  const homepageCards = await homepageCardsResponse.json();

  overviewActiveCars.textContent = String(cars.filter((car) => car.isActive).length);
  overviewHiddenCars.textContent = String(cars.filter((car) => !car.isActive).length);
  overviewPendingBids.textContent = String(bids.filter((bid) => bid.status === "pending").length);
  overviewBookings.textContent = String(bookings.length);
  overviewOpenSlots.textContent = String(slots.filter((slot) => !slot.booked_by).length);
  overviewHomepageCards.textContent = String(homepageCards.filter((card) => card.isActive).length);

  bookingList.innerHTML = bookings.length === 0 ? `<p>${adminText.noBookings}</p>` : "";
  bidList.innerHTML = bids.length === 0 ? `<p>${adminText.noBids}</p>` : "";
  renderGroupedSlots(slots);

  bookings.forEach((booking) => {
    const card = document.createElement("article");
    card.className = "admin-item";
    card.innerHTML = `
      <div>
        <h3>${booking.car_name}</h3>
        <p>${booking.date} kl. ${booking.time}</p>
        <p>${booking.customer_name} | ${booking.customer_email} | ${booking.customer_phone}</p>
        <p>${booking.notes || adminText.noNotes}</p>
      </div>
    `;
    bookingList.appendChild(card);
  });

  bids.forEach((bid) => {
    const card = document.createElement("article");
    card.className = "admin-item";
    const statusLabel = bid.status === "accepted"
      ? adminText.accepted
      : bid.status === "rejected"
        ? adminText.rejected
        : adminText.pending;
    const decisionClass = bid.status === "accepted"
      ? "decision-accepted"
      : bid.status === "rejected"
        ? "decision-rejected"
        : "decision-pending";
    card.innerHTML = `
      <div>
        <h3>${bid.car_name}</h3>
        <p>${adminText.bidAmount}: $${Number(bid.bid_amount).toLocaleString("en-US")}</p>
        <p>${bid.customer_name} | ${bid.customer_email} | ${bid.customer_phone}</p>
        <p>${bid.notes || adminText.noNotes}</p>
        <p class="${decisionClass}">${adminText.status}: ${statusLabel}</p>
        <textarea class="admin-response-input" data-bid-response="${bid.id}" rows="4" placeholder="${adminText.writeCustomerMessage}">${bid.response_message || ""}</textarea>
        <div class="admin-form-actions">
          <button class="button primary" type="button" data-accept-bid="${bid.id}">${adminText.acceptBid}</button>
          <button class="button secondary" type="button" data-reject-bid="${bid.id}">${adminText.rejectBid}</button>
          <a class="button secondary" href="mailto:${bid.customer_email}" target="_blank" rel="noreferrer">${adminText.emailCustomer}</a>
        </div>
      </div>
    `;
    bidList.appendChild(card);
  });

  Object.entries(settingsFields).forEach(([key, field]) => {
    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      field.checked = settings[key] === "true";
      return;
    }

    field.value = settings[key] || "";
  });

  const selectedSlotCar = slotCar.value;
  const selectedSlotFilter = slotFilter.value;
  slotCar.innerHTML = `<option value="">${adminText.allCars}</option>`;
  slotFilter.innerHTML = `<option value="">${adminText.allCars}</option>`;

  cars.forEach((car) => {
    const label = `${car.name}${car.isActive ? "" : ` (${adminText.allCarsHidden})`}`;
    const slotOption = document.createElement("option");
    slotOption.value = car.id;
    slotOption.textContent = label;
    slotCar.appendChild(slotOption);

    const filterOption = document.createElement("option");
    filterOption.value = car.id;
    filterOption.textContent = label;
    slotFilter.appendChild(filterOption);
  });

  if ([...slotCar.options].some((option) => option.value === selectedSlotCar)) {
    slotCar.value = selectedSlotCar;
  }

  if ([...slotFilter.options].some((option) => option.value === selectedSlotFilter)) {
    slotFilter.value = selectedSlotFilter;
  }

  carList.innerHTML = cars.length === 0 ? `<p>${adminText.noCars}</p>` : "";

  cars.forEach((car) => {
    const card = document.createElement("article");
    card.className = "admin-item";
    card.innerHTML = `
      <div>
        <h3>${car.name}</h3>
        <p>${car.id}</p>
        <p>${car.category === "premium" ? "Premium" : "Praktisk"}</p>
        <p>$${Number(car.price).toLocaleString("en-US")} | ${car.tagline}</p>
        <p class="${car.isActive ? "decision-accepted" : "decision-rejected"}">${car.isActive ? adminText.visibleOnWebsite : adminText.hiddenOnWebsite}</p>
      </div>
      <div class="admin-form-actions">
        <button class="button secondary" type="button" data-edit-car="${car.id}">${adminText.edit}</button>
        <button class="button secondary" type="button" data-delete-car="${car.id}">${adminText.delete}</button>
      </div>
    `;
    card.dataset.car = JSON.stringify(car);
    carList.appendChild(card);
  });

  homepageCardList.innerHTML = homepageCards.length === 0 ? `<p>${adminText.noHomepageCards}</p>` : "";

  homepageCards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "admin-item";
    const toggleLabel = card.isActive ? adminText.hide : adminText.show;
    article.innerHTML = `
      <div>
        <h3>${card.title}</h3>
        <p>${card.id}</p>
        <p>${card.eyebrow} | ${card.theme}</p>
        <p class="${card.isActive ? "decision-accepted" : "decision-rejected"}">${card.isActive ? adminText.visibleOnWebsite : adminText.hiddenOnWebsite}</p>
      </div>
      <div class="admin-form-actions">
        <button class="button secondary" type="button" data-edit-homepage-card="${card.id}">${adminText.edit}</button>
        <button class="button secondary" type="button" data-toggle-homepage-card="${card.id}">${toggleLabel}</button>
        <button class="button secondary" type="button" data-delete-homepage-card="${card.id}">${adminText.delete}</button>
      </div>
    `;
    article.dataset.homepageCard = JSON.stringify(card);
    homepageCardList.appendChild(article);
  });
};

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      const data = await response.json();
      showMessage(loginMessage, data.error || "Kunne ikke logge inn.", true);
      return;
    }

    loginForm.reset();
    loginMessage.hidden = true;
    setAdminVisible(true);
    await loadAdmin();
  } catch {
    showMessage(loginMessage, "Kunne ikke logge inn. Sjekk at serveren kjorer.", true);
  }
});

slotForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const carId = slotCar.value;
  const date = document.getElementById("slot-date").value;
  const time = document.getElementById("slot-time").value;

  const response = await fetch("/api/admin/slots", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ carId, date, time })
  });

  if (!response.ok) {
    const data = await response.json();
    showMessage(message, data.error || adminText.couldNotAddSlot, true);
    return;
  }

  showMessage(message, "Tidspunkt lagt til.");
  slotForm.reset();
  await loadAdmin();
});

siteSettingsForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = Object.entries(settingsFields).reduce((acc, [key, field]) => {
    if (field instanceof HTMLInputElement && field.type === "checkbox") {
      acc[key] = field.checked ? "true" : "false";
      return acc;
    }

    acc[key] = field.value.trim();
    return acc;
  }, {});

  const response = await fetch("/api/admin/site-settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const data = await response.json();
    showMessage(settingsMessage, data.error || adminText.couldNotSaveWebsiteContent, true);
    return;
  }

  showMessage(settingsMessage, "Forsideinnhold lagret.");
});

carForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    id: carFields.id.value.trim(),
    name: carFields.name.value.trim(),
    category: carFields.category.value,
    price: Number(carFields.price.value),
    tagline: carFields.tagline.value.trim(),
    meta: carFields.meta.value.split("|").map((item) => item.trim()).filter(Boolean),
    accent: carFields.accent.value.trim(),
    isActive: carFields.isActive.checked,
    summary: carFields.summary.value.trim(),
    overview: carFields.overview.value.trim(),
    specs: parseSpecs(carFields.specs.value),
    features: parseLines(carFields.features.value),
    gallery: parseLines(carFields.gallery.value)
  };

  const endpoint = editingCarId ? `/api/admin/cars/${editingCarId}` : "/api/admin/cars";
  const method = editingCarId ? "PUT" : "POST";
  const response = await fetch(endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const data = await response.json();
    showMessage(carMessage, data.error || "Kunne ikke lagre bil.", true);
    return;
  }

  showMessage(carMessage, editingCarId ? "Bil oppdatert." : "Bil opprettet.");
  populateCarForm();
  await loadAdmin();
});

carResetButton.addEventListener("click", () => {
  populateCarForm();
});

homepageCardForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    id: homepageCardFields.id.value.trim(),
    eyebrow: homepageCardFields.eyebrow.value.trim(),
    eyebrowNo: homepageCardFields.eyebrowNo.value.trim(),
    title: homepageCardFields.title.value.trim(),
    titleNo: homepageCardFields.titleNo.value.trim(),
    theme: homepageCardFields.theme.value.trim(),
    linkLabel: homepageCardFields.linkLabel.value.trim(),
    linkLabelNo: homepageCardFields.linkLabelNo.value.trim(),
    linkHref: homepageCardFields.linkHref.value.trim(),
    isActive: homepageCardFields.isActive.checked,
    body: homepageCardFields.body.value.trim(),
    bodyNo: homepageCardFields.bodyNo.value.trim(),
    items: parseLines(homepageCardFields.items.value),
    itemsNo: parseLines(homepageCardFields.itemsNo.value)
  };

  const endpoint = editingHomepageCardId ? `/api/admin/homepage-cards/${editingHomepageCardId}` : "/api/admin/homepage-cards";
  const method = editingHomepageCardId ? "PUT" : "POST";
  const response = await fetch(endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const data = await response.json();
    showMessage(homepageCardMessage, data.error || "Kunne ikke lagre forsidekort.", true);
    return;
  }

  showMessage(homepageCardMessage, editingHomepageCardId ? "Forsidekort oppdatert." : "Forsidekort opprettet.");
  populateHomepageCardForm();
  await loadAdmin();
});

homepageCardResetButton.addEventListener("click", () => {
  populateHomepageCardForm();
});

homepageCardNewButton.addEventListener("click", () => {
  populateHomepageCardForm();
  showAdminPanel("homepage-cards-panel");
});

panelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const panelId = button.dataset.adminPanelTarget;
    const scrollTargetId = button.dataset.scrollTarget;
    const focusTargetId = button.dataset.focusTarget;

    if (panelId) {
      openAdminDestination(panelId, scrollTargetId, focusTargetId);
    }
  });
});

adminMenuToggle?.addEventListener("click", () => {
  setAdminMenuOpen(true);
});

adminMenuClose?.addEventListener("click", () => {
  setAdminMenuOpen(false);
});

adminNavOverlay?.addEventListener("click", () => {
  setAdminMenuOpen(false);
});

slotFilter.addEventListener("change", async () => {
  await loadAdmin();
});

carList.addEventListener("click", async (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const editId = target.dataset.editCar;
  const deleteId = target.dataset.deleteCar;

  if (editId) {
    const card = target.closest(".admin-item");

    if (card?.dataset.car) {
      populateCarForm(JSON.parse(card.dataset.car));
    }
  }

  if (deleteId) {
    const response = await fetch(`/api/admin/cars/${deleteId}`, { method: "DELETE" });

    if (!response.ok) {
      const data = await response.json();
      showMessage(carMessage, data.error || adminText.couldNotDeleteCar, true);
      return;
    }

    showMessage(carMessage, adminText.carDeleted);
    populateCarForm();
    await loadAdmin();
  }
});

homepageCardList.addEventListener("click", async (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const editId = target.dataset.editHomepageCard;
  const toggleId = target.dataset.toggleHomepageCard;
  const deleteId = target.dataset.deleteHomepageCard;

  if (editId) {
    const card = target.closest(".admin-item");

    if (card?.dataset.homepageCard) {
      populateHomepageCardForm(JSON.parse(card.dataset.homepageCard));
    }
  }

  if (toggleId) {
    const card = target.closest(".admin-item");

    if (!card?.dataset.homepageCard) {
      return;
    }

    const parsedCard = JSON.parse(card.dataset.homepageCard);
    const response = await fetch(`/api/admin/homepage-cards/${toggleId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eyebrow: parsedCard.eyebrow,
        eyebrowNo: parsedCard.eyebrowNo,
        title: parsedCard.title,
        titleNo: parsedCard.titleNo,
        body: parsedCard.body,
        bodyNo: parsedCard.bodyNo,
        items: parsedCard.items,
        itemsNo: parsedCard.itemsNo,
        linkLabel: parsedCard.linkLabel,
        linkLabelNo: parsedCard.linkLabelNo,
        linkHref: parsedCard.linkHref,
        theme: parsedCard.theme,
        isActive: !parsedCard.isActive
      })
    });

    if (!response.ok) {
      const data = await response.json();
      showMessage(homepageCardMessage, data.error || adminText.couldNotUpdateHomepageCardVisibility, true);
      return;
    }

    showMessage(homepageCardMessage, parsedCard.isActive ? adminText.homepageCardHidden : adminText.homepageCardShown);
    await loadAdmin();
  }

  if (deleteId) {
    const response = await fetch(`/api/admin/homepage-cards/${deleteId}`, { method: "DELETE" });

    if (!response.ok) {
      const data = await response.json();
      showMessage(homepageCardMessage, data.error || adminText.couldNotDeleteHomepageCard, true);
      return;
    }

    showMessage(homepageCardMessage, adminText.homepageCardDeleted);
    populateHomepageCardForm();
    await loadAdmin();
  }
});

bidList.addEventListener("click", async (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const acceptId = target.dataset.acceptBid;
  const rejectId = target.dataset.rejectBid;
  const bidId = acceptId || rejectId;

  if (!bidId) {
    return;
  }

  const responseField = bidList.querySelector(`[data-bid-response="${bidId}"]`);
  const responseMessage = responseField instanceof HTMLTextAreaElement ? responseField.value.trim() : "";
  const status = acceptId ? "accepted" : "rejected";
  const response = await fetch(`/api/admin/bids/${bidId}/decision`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, responseMessage })
  });

  const data = await response.json();

  if (!response.ok) {
    showMessage(message, data.error || adminText.couldNotUpdateBid, true);
    return;
  }

  showMessage(message, status === "accepted" ? adminText.bidAccepted : adminText.bidRejected);
  await loadAdmin();

  if (data.customerReplyLink) {
    window.open(data.customerReplyLink, "_blank", "noopener,noreferrer");
  }
});

slotList.addEventListener("click", async (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const id = target.dataset.deleteId;

  if (!id) {
    return;
  }

  const response = await fetch(`/api/admin/slots/${id}`, { method: "DELETE" });

  if (!response.ok) {
    const data = await response.json();
    showMessage(message, data.error || adminText.couldNotDeleteSlot, true);
    return;
  }

  showMessage(message, adminText.slotRemoved);
  await loadAdmin();
});

logoutButton.addEventListener("click", async () => {
  await fetch("/api/admin/logout", { method: "POST" });
  setAdminVisible(false);
  slotList.innerHTML = "";
  bookingList.innerHTML = "";
  bidList.innerHTML = "";
  carList.innerHTML = "";
  homepageCardList.innerHTML = "";
  message.hidden = true;
  settingsMessage.hidden = true;
  carMessage.hidden = true;
  homepageCardMessage.hidden = true;
  populateCarForm();
  populateHomepageCardForm();
});

const bootstrapAdmin = async () => {
  const response = await fetch("/api/admin/session");

  if (!response.ok) {
    setAdminVisible(false);
    return;
  }

  const data = await response.json();
  setAdminVisible(data.authenticated);

  if (data.authenticated) {
    await loadAdmin();
    return;
  }

  if (data.usingDefaultCredentials) {
    showMessage(loginMessage, adminText.defaultLogin);
  }
};

bootstrapAdmin().catch(() => {
  setAdminVisible(false);
  showMessage(loginMessage, adminText.couldNotLoadAdminSession, true);
});
