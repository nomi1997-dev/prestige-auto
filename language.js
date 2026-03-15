const languageStorageKey = "prestige-auto-language";

const translations = {
  en: {
    languageLabel: "Language",
    inventoryNav: "Inventory",
    servicesNav: "Services",
    aboutNav: "About",
    contactNav: "Contact",
    bookDriveNav: "Book Test Drive",
    backToWebsite: "Back to website",
    backToInventory: "Back to inventory",
    heroCardHow: "How it works",
    heroCardDefaultTitle: "1. View a car 2. Choose a slot 3. Book a drive",
    heroCardDefaultBody: "Availability is controlled from one file, so you decide exactly which dates and times customers can pick.",
    heroCardStatOneDefault: "Static site",
    heroCardStatTwoDefault: "Easy to edit",
    servicesEyebrow: "What you sell",
    inventoryEyebrow: "Current inventory",
    bookingEyebrow: "Start booking",
    bookingCardTitleDefault: "Open the booking page to see every active car ready for test drives",
    bookingCardBodyDefault: "Use the Book Test Drive link to open a full list of available cars in a new tab, then choose the vehicle you want to test.",
    bookingCardHeading: "Simple next step",
    aboutDefaultHeading: "What you control",
    aboutDefaultNote: "Car pages, descriptions, gallery blocks, and all selectable test-drive dates and times.",
    detailsEyebrow: "Vehicle details",
    detailsButton: "Book test drive",
    specsEyebrow: "Key specs",
    descriptionEyebrow: "Description",
    bookingSectionEyebrow: "Test drive booking",
    bookingSectionTitle: "Choose an available date and time",
    bookingSectionBody: "Slots come from the backend, and you can manage them from admin.html.",
    bidEyebrow: "Make an offer",
    bidTitle: "Send a bid for this car",
    bidBody: "If the vehicle is a fit, customers can leave a serious offer and their contact details.",
    yourName: "Your name",
    emailAddress: "Email address",
    phoneNumber: "Phone number",
    selectDate: "Select a date",
    selectTime: "Select a time",
    bookingNotes: "Extra notes, finance questions, trade-in info",
    bidNotes: "Anything you want the dealership to know",
    bidAmount: "Your bid amount",
    submitBid: "Submit bid",
    bookDrivePageTitle: "Book Test Drive",
    bookDriveBrandCopy: "Book a test drive",
    bookDriveEyebrow: "Test drive list",
    bookDriveTitle: "Choose a car and go straight to its booking page.",
    bookDriveIntro: "Only active cars from your website appear here, so customers always see the current vehicles ready for bookings and bids.",
    adminButton: "Admin",
    activeCarsEyebrow: "Active cars",
    activeCarsTitle: "All vehicles currently visible on the website",
    viewCar: "View car",
    bookTestDrive: "Book test drive",
    noCarsAvailable: "No cars available right now.",
    inventoryLoadError: "Could not load the current inventory. Open the site from http://localhost:3000 and make sure the server is running.",
    inventoryFileMode: "Inventory only loads when the site is opened from http://localhost:3000, not by opening the HTML file directly.",
    bookingCarsLoadError: "Could not load cars for booking. Make sure the local server is running.",
    bookingCarsFileMode: "Open this page from http://localhost:3000/book-test-drive.html, not from the file directly.",
    noBookingCars: "No active cars are available for test drives right now.",
    homepageCardsError: "Could not load homepage cards.",
    homepageCardsEmpty: "No homepage cards added yet.",
    carNotFound: "Car not found",
    carNotFoundBody: "Return to the inventory page and choose a listed vehicle.",
    availabilityLoadError: "Could not load booking availability.",
    pageLoadError: "Could not load this car page.",
    bookingSuccess: "Test drive booked",
    bookingError: "Could not book test drive.",
    bidSuccess: "Bid submitted",
    bidError: "Could not submit your bid.",
    bidSuccessBody: "We have your details and can contact you if the seller wants to proceed.",
    bidSuccessAmount: "Your offer:",
    noNotes: "No notes.",
    timeAt: "at",
    noPremiumCars: "No premium cars are available right now.",
    noPracticalCars: "No practical cars are available right now."
  },
  no: {
    languageLabel: "Sprak",
    inventoryNav: "Biler",
    servicesNav: "Tjenester",
    aboutNav: "Om oss",
    contactNav: "Kontakt",
    bookDriveNav: "Bestill provekjøring",
    backToWebsite: "Tilbake til nettsiden",
    backToInventory: "Tilbake til biler",
    heroCardHow: "Slik fungerer det",
    heroCardDefaultTitle: "1. Se bilen 2. Velg tidspunkt 3. Bestill en tur",
    heroCardDefaultBody: "Tilgjengeligheten styres fra systemet, slik at du bestemmer nøyaktig hvilke datoer og tider kundene kan velge.",
    heroCardStatOneDefault: "Statisk side",
    heroCardStatTwoDefault: "Enkel å redigere",
    servicesEyebrow: "Hva du selger",
    inventoryEyebrow: "Biler på lager",
    bookingEyebrow: "Start bestilling",
    bookingCardTitleDefault: "Åpne bookingsiden for å se alle aktive biler klare for prøvekjøring",
    bookingCardBodyDefault: "Bruk Bestill prøvekjøring-lenken for å åpne en full liste over tilgjengelige biler i en ny fane, og velg deretter bilen du vil prøve.",
    bookingCardHeading: "Enkelt neste steg",
    aboutDefaultHeading: "Hva du styrer",
    aboutDefaultNote: "Bilsider, beskrivelser, galleriblokker og alle valgbare tider for prøvekjøring.",
    detailsEyebrow: "Bildetaljer",
    detailsButton: "Bestill provekjøring",
    specsEyebrow: "Nokkeldata",
    descriptionEyebrow: "Beskrivelse",
    bookingSectionEyebrow: "Bestilling av provekjøring",
    bookingSectionTitle: "Velg en tilgjengelig dato og tid",
    bookingSectionBody: "Tidspunktene kommer fra backend, og du kan administrere dem fra admin.html.",
    bidEyebrow: "Gi et bud",
    bidTitle: "Send et bud på denne bilen",
    bidBody: "Hvis bilen passer, kan kunden legge igjen et seriøst bud og kontaktinformasjon.",
    yourName: "Navnet ditt",
    emailAddress: "E-postadresse",
    phoneNumber: "Telefonnummer",
    selectDate: "Velg dato",
    selectTime: "Velg tid",
    bookingNotes: "Ekstra notater, finansspørsmål, innbytteinfo",
    bidNotes: "Alt du vil at forhandleren skal vite",
    bidAmount: "Budbeløp",
    submitBid: "Send bud",
    bookDrivePageTitle: "Bestill provekjøring",
    bookDriveBrandCopy: "Bestill en provekjøring",
    bookDriveEyebrow: "Liste for provekjøring",
    bookDriveTitle: "Velg en bil og gå rett til bookingsiden.",
    bookDriveIntro: "Kun aktive biler fra nettsiden vises her, slik at kundene alltid ser biler som er klare for booking og bud.",
    adminButton: "Admin",
    activeCarsEyebrow: "Aktive biler",
    activeCarsTitle: "Alle biler som for øyeblikket vises på nettsiden",
    viewCar: "Se bil",
    bookTestDrive: "Bestill provekjøring",
    noCarsAvailable: "Ingen biler er tilgjengelige akkurat nå.",
    inventoryLoadError: "Kunne ikke laste bilene. Åpne siden fra http://localhost:3000 og sjekk at serveren kjører.",
    inventoryFileMode: "Bilene lastes bare når siden åpnes fra http://localhost:3000, ikke ved å åpne HTML-filen direkte.",
    bookingCarsLoadError: "Kunne ikke laste biler for booking. Sjekk at den lokale serveren kjører.",
    bookingCarsFileMode: "Åpne denne siden fra http://localhost:3000/book-test-drive.html, ikke direkte fra filen.",
    noBookingCars: "Ingen aktive biler er tilgjengelige for provekjøring akkurat nå.",
    homepageCardsError: "Kunne ikke laste kortene på forsiden.",
    homepageCardsEmpty: "Ingen forsidekort er lagt til enda.",
    carNotFound: "Fant ikke bilen",
    carNotFoundBody: "Gå tilbake til oversikten og velg en bil fra listen.",
    availabilityLoadError: "Kunne ikke laste tilgjengelige tider.",
    pageLoadError: "Kunne ikke laste denne bilsiden.",
    bookingSuccess: "Provekjøring bestilt",
    bookingError: "Kunne ikke bestille provekjøring.",
    bidSuccess: "Bud sendt",
    bidError: "Kunne ikke sende budet ditt.",
    bidSuccessBody: "Vi har kontaktinformasjonen din og kan kontakte deg hvis selger vil gå videre.",
    bidSuccessAmount: "Ditt bud:",
    noNotes: "Ingen notater.",
    timeAt: "kl.",
    noPremiumCars: "Ingen premium-biler er tilgjengelige akkurat nå.",
    noPracticalCars: "Ingen praktiske biler er tilgjengelige akkurat nå."
  }
};

const getStoredLanguage = () => {
  const stored = localStorage.getItem(languageStorageKey);
  return stored === "en" ? "en" : "no";
};

const getText = (key) => {
  const language = getStoredLanguage();
  return translations[language][key] || translations.en[key] || key;
};

const localeForLanguage = () => (getStoredLanguage() === "no" ? "nb-NO" : "en-US");

const applyLanguage = () => {
  document.documentElement.lang = getStoredLanguage() === "no" ? "no" : "en";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = getText(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = getText(node.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-language-select]").forEach((select) => {
    if (select instanceof HTMLSelectElement) {
      select.value = getStoredLanguage();
    }
  });

  window.dispatchEvent(new CustomEvent("site-language-change", { detail: { language: getStoredLanguage() } }));
};

const setLanguage = (language) => {
  localStorage.setItem(languageStorageKey, language === "no" ? "no" : "en");
  applyLanguage();
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-language-select]").forEach((select) => {
    select.addEventListener("change", (event) => {
      const target = event.target;

      if (target instanceof HTMLSelectElement) {
        setLanguage(target.value);
      }
    });
  });

  applyLanguage();
});

window.siteLanguage = {
  getLanguage: getStoredLanguage,
  setLanguage,
  translate: getText,
  locale: localeForLanguage
};
