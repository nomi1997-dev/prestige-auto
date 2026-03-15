const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const express = require("express");
const Database = require("better-sqlite3");

const envPath = path.join(__dirname, ".env");

const loadEnvFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const content = fs.readFileSync(filePath, "utf8");

  content.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      return;
    }

    const separatorIndex = trimmed.indexOf("=");

    if (separatorIndex === -1) {
      return;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();

    if (!key || process.env[key] !== undefined) {
      return;
    }

    if ((value.startsWith("\"") && value.endsWith("\"")) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  });
};

loadEnvFile(envPath);

const app = express();
const port = process.env.PORT || 3000;
const adminUsername = process.env.ADMIN_USERNAME || "admin";
const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH || "";
const adminPassword = process.env.ADMIN_PASSWORD || "change-me-now";
const usingDefaultAdminPassword = !adminPasswordHash && adminUsername === "admin" && adminPassword === "change-me-now";
const configuredDbPath = process.env.DB_PATH || path.join(__dirname, "data.db");
const dbDirectory = path.dirname(configuredDbPath);

if (!fs.existsSync(dbDirectory)) {
  fs.mkdirSync(dbDirectory, { recursive: true });
}

const dbPath = configuredDbPath;
const db = new Database(dbPath);
const adminSessions = new Map();
const defaultSiteSettings = {
  brandName: "PRESTIGE AUTO",
  brandTagline: "Used cars ready to drive",
  brandNameNo: "PRESTIGE AUTO",
  brandTaglineNo: "Brukte biler klare for kjoring",
  heroEyebrow: "Car sales website",
  heroTitle: "Browse the cars, book a test drive, or send a bid from each vehicle page.",
  heroIntro: "Every car card now links to its own page with full description, specifications, booking slots, and a simple bid form for serious buyers.",
  heroEyebrowNo: "Nettside for bilsalg",
  heroTitleNo: "Se biler, bestill en provekjoring, eller send et bud fra hver bilside.",
  heroIntroNo: "Hvert bilkort leder til sin egen side med full beskrivelse, spesifikasjoner, bookingtider og et enkelt budskjema for seriøse kjopere.",
  heroCardEyebrow: "How it works",
  heroCardTitle: "1. View a car 2. Choose a slot 3. Book a drive",
  heroCardBody: "Availability is controlled from one file, so you decide exactly which dates and times customers can pick.",
  heroCardStatOne: "Static site",
  heroCardStatTwo: "Easy to edit",
  heroCardEyebrowNo: "Slik fungerer det",
  heroCardTitleNo: "1. Se bilen 2. Velg tidspunkt 3. Bestill en tur",
  heroCardBodyNo: "Tilgjengelighet styres fra ett system, slik at du bestemmer nøyaktig hvilke datoer og tider kundene kan velge.",
  heroCardStatOneNo: "Statisk side",
  heroCardStatTwoNo: "Enkel å redigere",
  heroPrimaryLabel: "Browse Cars",
  heroSecondaryLabel: "Book Test Drive",
  heroPrimaryLabelNo: "Se biler",
  heroSecondaryLabelNo: "Bestill provekjoring",
  accentColor: "#d66b2d",
  heroLayout: "split",
  showServicesSection: "true",
  showBookingSection: "true",
  showAboutSection: "true",
  showContactSection: "true",
  statsOneValue: "85+",
  statsOneLabel: "Cars available now",
  statsTwoValue: "Direct booking",
  statsTwoLabel: "Dedicated details pages for every car",
  statsThreeValue: "Editable",
  statsThreeLabel: "Custom test-drive dates, times, and bids",
  statsOneValueNo: "85+",
  statsOneLabelNo: "Biler tilgjengelig nå",
  statsTwoValueNo: "Direkte booking",
  statsTwoLabelNo: "Egne detaljsider for hver bil",
  statsThreeValueNo: "Redigerbar",
  statsThreeLabelNo: "Tilpassede tider for prøvekjøring og bud",
  servicesEyebrow: "What you sell",
  servicesTitle: "Cars for daily driving, family life, and buyers who want something premium",
  servicesEyebrowNo: "Hva du selger",
  inventoryTitle: "Open any car to view details, book a drive, or place a bid",
  inventoryEyebrow: "Current inventory",
  inventoryEyebrowNo: "Biler på lager",
  premiumEyebrow: "Premium",
  premiumTitle: "Premium cars",
  premiumEyebrowNo: "Premium",
  premiumTitleNo: "Premium-biler",
  practicalEyebrow: "Practical",
  practicalTitle: "Practical cars",
  practicalEyebrowNo: "Praktisk",
  practicalTitleNo: "Praktiske biler",
  bookingListTitle: "Open the booking page to see every active car ready for test drives",
  bookingEyebrow: "Start booking",
  bookingNoteHeading: "Simple next step",
  bookingNoteBody: "Use the Book Test Drive link to open a full list of available cars in a new tab, then choose the vehicle you want to test.",
  servicesTitleNo: "Biler for hverdagskjoring, familieliv og kjopere som vil ha noe premium",
  inventoryTitleNo: "Apne en bil for a se detaljer, bestille en tur eller legge inn et bud",
  bookingEyebrowNo: "Start bestilling",
  bookingListTitleNo: "Apne bookingsiden for a se alle aktive biler klare for provekjoring",
  bookingNoteHeadingNo: "Enkelt neste steg",
  bookingNoteBodyNo: "Bruk Bestill provekjoring-lenken for a apne en full liste over tilgjengelige biler i en ny fane, og velg deretter bilen du vil prove.",
  aboutEyebrow: "About Prestige Auto",
  aboutTitle: "A cleaner sales flow from car discovery to test-drive booking.",
  aboutBody: "Customers can browse inventory on the front page, open a dedicated page for each car, then choose from the time slots you make available.",
  aboutNoteHeading: "What you control",
  aboutNoteBody: "Car pages, descriptions, gallery blocks, and all selectable test-drive dates and times.",
  aboutEyebrowNo: "Om Prestige Auto",
  aboutTitleNo: "En renere salgsflyt fra bilsok til provekjoring.",
  aboutBodyNo: "Kunder kan bla gjennom lageret pa forsiden, apne en egen side for hver bil og deretter velge blant tidene du gor tilgjengelige.",
  aboutNoteHeadingNo: "Hva du styrer",
  aboutNoteBodyNo: "Bilsider, beskrivelser, galleriblokker og alle valgbare tider for provekjoring.",
  contactEyebrow: "Need help",
  contactTitle: "Use the dedicated car pages to manage bookings, then replace placeholders with real car photos.",
  contactBody: "Edit the availability in availability.js whenever you want to open or remove booking slots.",
  contactEyebrowNo: "Trenger du hjelp",
  contactTitleNo: "Bruk de dedikerte bilsidene for å håndtere bookinger, og bytt deretter ut plassholderne med ekte bilbilder.",
  contactBodyNo: "Rediger tilgjengeligheten nar du vil apne eller fjerne tider for booking.",
  contentMaxWidth: "1160",
  sectionGap: "48",
  cardRadius: "28",
  cardPadding: "28",
  heroTitleSize: "6.2",
  bodyTextSize: "1",
  backgroundStyle: "soft",
  surfaceStyle: "glass",
  buttonStyle: "rounded",
  customCss: ""
};
const defaultCars = [
  {
    id: "bmw-330e-2023",
    category: "premium",
    name: "2023 BMW 330e M Sport",
    price: 34900,
    tagline: "Plug-in hybrid with low mileage",
    summary: "Black sapphire sedan with digital cockpit, heated seats, reverse camera, and full dealer history.",
    overview: "A strong all-round premium saloon with everyday comfort, hybrid efficiency, and a sharper M Sport look. This page is where you can add the real images, exact spec sheet, and any dealership notes you want buyers to see before they book.",
    specs: {
      Year: "2023",
      Fuel: "Plug-in Hybrid",
      Mileage: "18,400 miles",
      Gearbox: "Automatic",
      Drive: "Rear-wheel drive",
      Color: "Black Sapphire"
    },
    features: [
      "Digital cockpit and navigation",
      "Heated front seats",
      "Parking sensors and reverse camera",
      "Full service history"
    ],
    gallery: ["bmw-main", "bmw-side", "bmw-interior"],
    meta: ["Hybrid", "18,400 miles"],
    accent: "bmw"
  },
  {
    id: "audi-q5-2022",
    category: "premium",
    name: "2022 Audi Q5 S Line",
    price: 31900,
    tagline: "Quattro SUV with premium interior",
    summary: "Well-equipped SUV with virtual cockpit, leather cabin, adaptive cruise, and power tailgate.",
    overview: "A practical premium SUV for buyers who want ride height, all-weather confidence, and modern Audi tech. Use this section for service history, ownership background, finance examples, or warranty terms.",
    specs: {
      Year: "2022",
      Fuel: "Diesel",
      Mileage: "27,100 miles",
      Gearbox: "Automatic",
      Drive: "Quattro AWD",
      Color: "Glacier White"
    },
    features: [
      "Audi virtual cockpit",
      "Leather upholstery",
      "Adaptive cruise control",
      "Electric tailgate"
    ],
    gallery: ["audi-main", "audi-side", "audi-interior"],
    meta: ["Diesel", "27,100 miles"],
    accent: "audi"
  },
  {
    id: "golf-gti-2021",
    category: "practical",
    name: "2021 Volkswagen Golf GTI",
    price: 27900,
    tagline: "Performance hatch with DSG gearbox",
    summary: "Fast daily driver with matrix lights, upgraded sound, and a confident GTI setup.",
    overview: "The Golf GTI gives you a practical hatchback body with real pace and a strong equipment list. This template lets you present the car in a more serious sales format than a single inventory card.",
    specs: {
      Year: "2021",
      Fuel: "Petrol",
      Mileage: "22,600 miles",
      Gearbox: "DSG Automatic",
      Drive: "Front-wheel drive",
      Color: "Tornado Red"
    },
    features: [
      "Matrix LED headlights",
      "Sports seats",
      "Upgraded sound system",
      "Drive mode selection"
    ],
    gallery: ["golf-main", "golf-side", "golf-interior"],
    meta: ["Petrol", "22,600 miles"],
    accent: "golf"
  },
  {
    id: "volvo-xc90-2020",
    category: "practical",
    name: "2020 Volvo XC90 Inscription",
    price: 38900,
    tagline: "Seven-seat SUV with premium comfort",
    summary: "Panoramic roof, pilot assist, seven seats, and a clean Scandinavian interior.",
    overview: "A strong family SUV with space, comfort, and a premium cabin feel. This is the place to list family-friendly features, safety equipment, and any package upgrades the vehicle has.",
    specs: {
      Year: "2020",
      Fuel: "Petrol",
      Mileage: "35,200 miles",
      Gearbox: "Automatic",
      Drive: "All-wheel drive",
      Color: "Silver Dawn"
    },
    features: [
      "Seven-seat configuration",
      "Panoramic sunroof",
      "Pilot Assist",
      "Premium leather interior"
    ],
    gallery: ["volvo-main", "volvo-side", "volvo-interior"],
    meta: ["SUV", "35,200 miles"],
    accent: "volvo"
  }
];
const defaultHomepageCards = [
  {
    id: "premium",
    eyebrow: "Premium",
    eyebrowNo: "Premium",
    title: "Executive and performance stock",
    titleNo: "Premium-biler med fokus pa kvalitet",
    body: "German saloons, coupes, and hybrids with low mileage and strong specifications.",
    bodyNo: "Tyske sedaner, coupeer og hybrider med lav kilometerstand og sterke spesifikasjoner.",
    items: ["BMW, Audi, Mercedes-Benz", "Hybrid and petrol options", "Warranty-ready vehicles"],
    itemsNo: ["BMW, Audi, Mercedes-Benz", "Hybrid- og bensinalternativer", "Biler klare for garanti"],
    linkLabel: "Explore premium cars",
    linkLabelNo: "Se premium-biler",
    linkHref: "#inventory",
    theme: "performance",
    isActive: true
  },
  {
    id: "practical",
    eyebrow: "Practical",
    eyebrowNo: "Praktisk",
    title: "Everyday cars and family SUVs",
    titleNo: "Hverdagsbiler og familie-SUV-er",
    body: "Reliable hatchbacks, crossovers, and seven-seat options chosen for comfort and value.",
    bodyNo: "Paalitelige kombibiler, crossovere og syvsetere valgt for komfort og verdi.",
    items: ["City-friendly hatchbacks", "Family SUVs and estates", "Finance and trade-in options"],
    itemsNo: ["Byvennlige kombibiler", "Familie-SUV-er og stasjonsvogner", "Finansiering og innbytte"],
    linkLabel: "See all practical cars",
    linkLabelNo: "Se praktiske biler",
    linkHref: "#inventory",
    theme: "utility",
    isActive: true
  }
];

app.use(express.json());

const isAdminRoute = (requestPath) => (
  requestPath.startsWith("/api/admin")
);

const createPasswordHash = (password, salt = crypto.randomBytes(16).toString("hex")) => {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

const passwordMatches = (password) => {
  if (adminPasswordHash) {
    const [salt, storedHash] = adminPasswordHash.split(":");

    if (!salt || !storedHash) {
      return false;
    }

    const computedHash = crypto.scryptSync(password, salt, 64);
    const expectedHash = Buffer.from(storedHash, "hex");

    return expectedHash.length === computedHash.length &&
      crypto.timingSafeEqual(expectedHash, computedHash);
  }

  return password === adminPassword;
};

const parseCookies = (header = "") => (
  header
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce((acc, item) => {
      const [key, ...rest] = item.split("=");
      acc[key] = decodeURIComponent(rest.join("="));
      return acc;
    }, {})
);

const createAdminSession = (username) => {
  const token = crypto.randomBytes(24).toString("hex");
  adminSessions.set(token, { username, createdAt: Date.now() });
  return token;
};

const getSiteSettings = () => {
  const rows = db.prepare("SELECT setting_key, setting_value FROM website_settings").all();
  const settings = rows.reduce((acc, row) => {
    acc[row.setting_key] = row.setting_value;
    return acc;
  }, { ...defaultSiteSettings });

  if (!settings.bookingListTitle && settings.shortlistTitle) {
    settings.bookingListTitle = settings.shortlistTitle;
  }

  delete settings.shortlistTitle;
  return settings;
};

const serializeCar = (row) => ({
  id: row.id,
  category: row.category || "practical",
  name: row.name,
  price: row.price,
  tagline: row.tagline,
  summary: row.summary,
  overview: row.overview,
  specs: JSON.parse(row.specs_json),
  features: JSON.parse(row.features_json),
  gallery: JSON.parse(row.gallery_json),
  meta: JSON.parse(row.meta_json),
  accent: row.accent,
  isActive: Boolean(row.is_active)
});

const getCars = (includeInactive = false) => (
  db.prepare(`
    SELECT *
    FROM car_inventory
    ${includeInactive ? "" : "WHERE is_active = 1"}
    ORDER BY created_at DESC, name ASC
  `).all().map(serializeCar)
);

const getCarById = (id, includeInactive = false) => {
  const row = db.prepare(`
    SELECT *
    FROM car_inventory
    WHERE id = ?
    ${includeInactive ? "" : "AND is_active = 1"}
  `).get(id);
  return row ? serializeCar(row) : null;
};

const serializeHomepageCard = (row) => ({
  id: row.id,
  eyebrow: row.eyebrow,
  eyebrowNo: row.eyebrow_no || row.eyebrow,
  title: row.title,
  titleNo: row.title_no || row.title,
  body: row.body,
  bodyNo: row.body_no || row.body,
  items: JSON.parse(row.items_json),
  itemsNo: JSON.parse(row.items_json_no || row.items_json),
  linkLabel: row.link_label,
  linkLabelNo: row.link_label_no || row.link_label,
  linkHref: row.link_href,
  theme: row.theme,
  isActive: Boolean(row.is_active)
});

const getHomepageCards = (includeInactive = false) => (
  db.prepare(`
    SELECT *
    FROM homepage_cards
    ${includeInactive ? "" : "WHERE is_active = 1"}
    ORDER BY created_at ASC, title ASC
  `).all().map(serializeHomepageCard)
);

const ensureColumn = (tableName, columnName, definition) => {
  const columns = db.prepare(`PRAGMA table_info(${tableName})`).all();

  if (!columns.some((column) => column.name === columnName)) {
    db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`);
  }
};

const migrateAvailabilitySlotsForCars = () => {
  const columns = db.prepare("PRAGMA table_info(availability_slots)").all();
  const hasCarId = columns.some((column) => column.name === "car_id");

  if (hasCarId) {
    return;
  }

  db.exec("PRAGMA foreign_keys = OFF");
  db.exec(`
    CREATE TABLE availability_slots_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      car_id TEXT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(date, time, car_id)
    );

    INSERT INTO availability_slots_new (id, car_id, date, time, created_at)
    SELECT id, NULL, date, time, created_at
    FROM availability_slots;

    DROP TABLE availability_slots;
    ALTER TABLE availability_slots_new RENAME TO availability_slots;
  `);
  db.exec("PRAGMA foreign_keys = ON");
};

const requireAdminAuth = (req, res, next) => {
  const cookies = parseCookies(req.headers.cookie);
  const sessionToken = cookies.admin_session;

  if (!sessionToken || !adminSessions.has(sessionToken)) {
    return res.status(401).json({ error: "Authentication required." });
  }

  req.adminUser = adminSessions.get(sessionToken);
  next();
};

app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== adminUsername || !passwordMatches(password || "")) {
    return res.status(401).json({ error: "Invalid admin credentials." });
  }

  const sessionToken = createAdminSession(username);
  res.setHeader("Set-Cookie", `admin_session=${sessionToken}; HttpOnly; Path=/; SameSite=Lax`);
  res.json({ ok: true });
});

app.get("/api/admin/session", (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const sessionToken = cookies.admin_session;
  const authenticated = Boolean(sessionToken && adminSessions.has(sessionToken));

  res.json({
    authenticated,
    username: authenticated ? adminSessions.get(sessionToken).username : null,
    usingDefaultCredentials: usingDefaultAdminPassword
  });
});

app.post("/api/admin/logout", (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const sessionToken = cookies.admin_session;

  if (sessionToken) {
    adminSessions.delete(sessionToken);
  }

  res.setHeader("Set-Cookie", "admin_session=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax");
  res.json({ ok: true });
});

app.use((req, res, next) => {
  if (isAdminRoute(req.path)) {
    return requireAdminAuth(req, res, next);
  }

  next();
});

app.use(express.static(__dirname));

const initDb = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS availability_slots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      car_id TEXT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(date, time, car_id)
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slot_id INTEGER NOT NULL UNIQUE,
      car_id TEXT NOT NULL,
      car_name TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (slot_id) REFERENCES availability_slots(id)
    );

    CREATE TABLE IF NOT EXISTS bids (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      car_id TEXT NOT NULL,
      car_name TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      bid_amount REAL NOT NULL,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'pending',
      response_message TEXT,
      decided_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS website_settings (
      setting_key TEXT PRIMARY KEY,
      setting_value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS car_inventory (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL DEFAULT 'practical',
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      tagline TEXT NOT NULL,
      summary TEXT NOT NULL,
      overview TEXT NOT NULL,
      specs_json TEXT NOT NULL,
      features_json TEXT NOT NULL,
      gallery_json TEXT NOT NULL,
      meta_json TEXT NOT NULL,
      accent TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS homepage_cards (
      id TEXT PRIMARY KEY,
      eyebrow TEXT NOT NULL,
      eyebrow_no TEXT,
      title TEXT NOT NULL,
      title_no TEXT,
      body TEXT NOT NULL,
      body_no TEXT,
      items_json TEXT NOT NULL,
      items_json_no TEXT,
      link_label TEXT NOT NULL,
      link_label_no TEXT,
      link_href TEXT NOT NULL,
      theme TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const slotCount = db.prepare("SELECT COUNT(*) AS count FROM availability_slots").get().count;

  migrateAvailabilitySlotsForCars();
  ensureColumn("bids", "status", "TEXT NOT NULL DEFAULT 'pending'");
  ensureColumn("bids", "response_message", "TEXT");
  ensureColumn("bids", "decided_at", "TEXT");
  ensureColumn("car_inventory", "is_active", "INTEGER NOT NULL DEFAULT 1");
  ensureColumn("car_inventory", "category", "TEXT NOT NULL DEFAULT 'practical'");
  ensureColumn("homepage_cards", "is_active", "INTEGER NOT NULL DEFAULT 1");
  ensureColumn("homepage_cards", "eyebrow_no", "TEXT");
  ensureColumn("homepage_cards", "title_no", "TEXT");
  ensureColumn("homepage_cards", "body_no", "TEXT");
  ensureColumn("homepage_cards", "items_json_no", "TEXT");
  ensureColumn("homepage_cards", "link_label_no", "TEXT");
  db.exec(`
    UPDATE homepage_cards SET eyebrow_no = eyebrow WHERE eyebrow_no IS NULL OR TRIM(eyebrow_no) = '';
    UPDATE homepage_cards SET title_no = title WHERE title_no IS NULL OR TRIM(title_no) = '';
    UPDATE homepage_cards SET body_no = body WHERE body_no IS NULL OR TRIM(body_no) = '';
    UPDATE homepage_cards SET items_json_no = items_json WHERE items_json_no IS NULL OR TRIM(items_json_no) = '';
    UPDATE homepage_cards SET link_label_no = link_label WHERE link_label_no IS NULL OR TRIM(link_label_no) = '';
  `);

  if (slotCount === 0) {
    const seed = db.prepare("INSERT INTO availability_slots (date, time) VALUES (?, ?)");
    const defaults = [
      ["2026-03-18", "10:00"], ["2026-03-18", "12:00"], ["2026-03-18", "15:00"],
      ["2026-03-19", "09:30"], ["2026-03-19", "13:30"], ["2026-03-19", "16:00"],
      ["2026-03-21", "11:00"], ["2026-03-21", "14:00"],
      ["2026-03-22", "10:30"], ["2026-03-22", "12:30"], ["2026-03-22", "15:30"]
    ];

    const insertMany = db.transaction((rows) => {
      rows.forEach((row) => seed.run(row[0], row[1]));
    });

    insertMany(defaults);
  }

  const upsertSetting = db.prepare(`
    INSERT INTO website_settings (setting_key, setting_value)
    VALUES (?, ?)
    ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value
  `);

  const seedSettings = db.transaction((entries) => {
    entries.forEach(([key, value]) => {
      const existing = db.prepare("SELECT setting_key FROM website_settings WHERE setting_key = ?").get(key);

      if (!existing) {
        upsertSetting.run(key, value);
      }
    });
  });

  seedSettings(Object.entries(defaultSiteSettings));

  const legacyShortlistSetting = db.prepare(`
    SELECT setting_value
    FROM website_settings
    WHERE setting_key = 'shortlistTitle'
  `).get();

  if (legacyShortlistSetting) {
    upsertSetting.run("bookingListTitle", legacyShortlistSetting.setting_value);
    db.prepare("DELETE FROM website_settings WHERE setting_key = 'shortlistTitle'").run();
  }

  const carCount = db.prepare("SELECT COUNT(*) AS count FROM car_inventory").get().count;

  if (carCount === 0) {
    const insertCar = db.prepare(`
      INSERT INTO car_inventory (
        id, category, name, price, tagline, summary, overview, specs_json, features_json, gallery_json, meta_json, accent, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const seedCars = db.transaction((cars) => {
      cars.forEach((car) => {
        insertCar.run(
          car.id,
          car.category,
          car.name,
          car.price,
          car.tagline,
          car.summary,
          car.overview,
          JSON.stringify(car.specs),
          JSON.stringify(car.features),
          JSON.stringify(car.gallery),
          JSON.stringify(car.meta),
          car.accent,
          1
        );
      });
    });

    seedCars(defaultCars);
  }

  const homepageCardCount = db.prepare("SELECT COUNT(*) AS count FROM homepage_cards").get().count;

  if (homepageCardCount === 0) {
    const insertHomepageCard = db.prepare(`
      INSERT INTO homepage_cards (
        id, eyebrow, eyebrow_no, title, title_no, body, body_no, items_json, items_json_no, link_label, link_label_no, link_href, theme, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const seedHomepageCards = db.transaction((cards) => {
      cards.forEach((card) => {
        insertHomepageCard.run(
          card.id,
          card.eyebrow,
          card.eyebrowNo,
          card.title,
          card.titleNo,
          card.body,
          card.bodyNo,
          JSON.stringify(card.items),
          JSON.stringify(card.itemsNo),
          card.linkLabel,
          card.linkLabelNo,
          card.linkHref,
          card.theme,
          card.isActive ? 1 : 0
        );
      });
    });

    seedHomepageCards(defaultHomepageCards);
  }
};

initDb();

app.get("/api/availability", (_req, res) => {
  const carId = typeof _req.query.carId === "string" ? _req.query.carId.trim() : "";
  const rows = db.prepare(`
    SELECT s.id, s.date, s.time
    FROM availability_slots s
    LEFT JOIN bookings b ON b.slot_id = s.id
    WHERE b.id IS NULL
      AND (s.car_id IS NULL OR s.car_id = ?)
    ORDER BY s.date, s.time
  `).all(carId);

  const grouped = rows.reduce((acc, row) => {
    const existing = acc.find((item) => item.date === row.date);

    if (existing) {
      existing.times.push({ id: row.id, value: row.time });
    } else {
      acc.push({ date: row.date, times: [{ id: row.id, value: row.time }] });
    }

    return acc;
  }, []);

  res.json(grouped);
});

app.get("/api/site-settings", (_req, res) => {
  res.json(getSiteSettings());
});

app.get("/api/homepage-cards", (_req, res) => {
  res.json(getHomepageCards());
});

app.get("/api/cars", (_req, res) => {
  res.json(getCars());
});

app.get("/api/cars/:id", (req, res) => {
  const car = getCarById(req.params.id);

  if (!car) {
    return res.status(404).json({ error: "Car not found." });
  }

  res.json(car);
});

app.post("/api/bookings", (req, res) => {
  const { slotId, carId, carName, customerName, customerEmail, customerPhone, notes } = req.body;

  if (!slotId || !carId || !carName || !customerName || !customerEmail || !customerPhone) {
    return res.status(400).json({ error: "Missing required booking fields." });
  }

  const slot = db.prepare(`
    SELECT s.id, s.date, s.time, s.car_id
    FROM availability_slots s
    LEFT JOIN bookings b ON b.slot_id = s.id
    WHERE s.id = ? AND b.id IS NULL
  `).get(slotId);

  if (!slot) {
    return res.status(409).json({ error: "That time slot is no longer available." });
  }

  if (slot.car_id && slot.car_id !== carId) {
    return res.status(409).json({ error: "That time slot does not belong to this car." });
  }

  const insert = db.prepare(`
    INSERT INTO bookings (slot_id, car_id, car_name, customer_name, customer_email, customer_phone, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insert.run(slot.id, carId, carName, customerName, customerEmail, customerPhone, notes || "");

  res.status(201).json({
    message: "Test drive booked successfully.",
    booking: {
      carName,
      date: slot.date,
      time: slot.time,
      customerName,
      customerEmail,
      customerPhone
    }
  });
});

app.post("/api/bids", (req, res) => {
  const { carId, customerName, customerEmail, customerPhone, bidAmount, notes } = req.body;

  if (!carId || !customerName || !customerEmail || !customerPhone || !Number.isFinite(Number(bidAmount))) {
    return res.status(400).json({ error: "Missing required bid fields." });
  }

  const car = getCarById(carId);

  if (!car) {
    return res.status(404).json({ error: "That car could not be found." });
  }

  db.prepare(`
    INSERT INTO bids (car_id, car_name, customer_name, customer_email, customer_phone, bid_amount, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    car.id,
    car.name,
    String(customerName).trim(),
    String(customerEmail).trim(),
    String(customerPhone).trim(),
    Number(bidAmount),
    String(notes || "").trim()
  );

  res.status(201).json({
    message: "Bid submitted successfully.",
    bid: {
      carName: car.name,
      bidAmount: Number(bidAmount),
      customerName: String(customerName).trim()
    }
  });
});

app.get("/api/admin/slots", (_req, res) => {
  const rows = db.prepare(`
    SELECT s.id, s.car_id, s.date, s.time, b.customer_name AS booked_by, b.car_name,
           c.name AS slot_car_name
    FROM availability_slots s
    LEFT JOIN bookings b ON b.slot_id = s.id
    LEFT JOIN car_inventory c ON c.id = s.car_id
    ORDER BY s.date, s.time
  `).all();

  res.json(rows);
});

app.post("/api/admin/slots", (req, res) => {
  const { carId, date, time } = req.body;

  if (!date || !time) {
    return res.status(400).json({ error: "Date and time are required." });
  }

  const normalizedCarId = typeof carId === "string" && carId.trim() ? carId.trim() : null;

  if (normalizedCarId) {
    const car = getCarById(normalizedCarId, true);

    if (!car) {
      return res.status(404).json({ error: "Selected car was not found." });
    }
  }

  try {
    const result = db.prepare("INSERT INTO availability_slots (car_id, date, time) VALUES (?, ?, ?)").run(normalizedCarId, date, time);
    return res.status(201).json({ id: result.lastInsertRowid, carId: normalizedCarId, date, time });
  } catch (error) {
    if (String(error.message).includes("UNIQUE")) {
      return res.status(409).json({ error: "That slot already exists." });
    }

    return res.status(500).json({ error: "Could not add slot." });
  }
});

app.delete("/api/admin/slots/:id", (req, res) => {
  const id = Number(req.params.id);
  const booking = db.prepare("SELECT id FROM bookings WHERE slot_id = ?").get(id);

  if (booking) {
    return res.status(409).json({ error: "That slot already has a booking and cannot be removed." });
  }

  db.prepare("DELETE FROM availability_slots WHERE id = ?").run(id);
  res.status(204).end();
});

app.get("/api/admin/bookings", (_req, res) => {
  const rows = db.prepare(`
    SELECT b.id, b.car_name, b.customer_name, b.customer_email, b.customer_phone, b.notes, s.date, s.time, b.created_at
    FROM bookings b
    JOIN availability_slots s ON s.id = b.slot_id
    ORDER BY s.date, s.time
  `).all();

  res.json(rows);
});

app.get("/api/admin/bids", (_req, res) => {
  const rows = db.prepare(`
    SELECT id, car_id, car_name, customer_name, customer_email, customer_phone, bid_amount, notes, status, response_message, decided_at, created_at
    FROM bids
    ORDER BY created_at DESC
  `).all();

  res.json(rows);
});

app.put("/api/admin/bids/:id/decision", (req, res) => {
  const bidId = Number(req.params.id);
  const { status, responseMessage } = req.body || {};
  const normalizedStatus = String(status || "").trim().toLowerCase();
  const message = String(responseMessage || "").trim();

  if (!["accepted", "rejected"].includes(normalizedStatus)) {
    return res.status(400).json({ error: "Bid status must be accepted or rejected." });
  }

  const bid = db.prepare(`
    SELECT id, car_name, customer_name, customer_email, bid_amount
    FROM bids
    WHERE id = ?
  `).get(bidId);

  if (!bid) {
    return res.status(404).json({ error: "Bid not found." });
  }

  db.prepare(`
    UPDATE bids
    SET status = ?, response_message = ?, decided_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(normalizedStatus, message, bidId);

  const subject = encodeURIComponent(`Update on your bid for ${bid.car_name}`);
  const bodyText = [
    `Hello ${bid.customer_name},`,
    "",
    normalizedStatus === "accepted"
      ? `Your bid of $${Number(bid.bid_amount).toLocaleString("en-US")} for ${bid.car_name} has been accepted.`
      : `Your bid of $${Number(bid.bid_amount).toLocaleString("en-US")} for ${bid.car_name} was not accepted.`,
    "",
    message || "Thank you for your interest.",
    "",
    "Prestige Auto"
  ].join("\n");

  res.json({
    ok: true,
    bid: db.prepare(`
      SELECT id, car_id, car_name, customer_name, customer_email, customer_phone, bid_amount, notes, status, response_message, decided_at, created_at
      FROM bids
      WHERE id = ?
    `).get(bidId),
    customerReplyLink: `mailto:${encodeURIComponent(bid.customer_email)}?subject=${subject}&body=${encodeURIComponent(bodyText)}`
  });
});

app.get("/api/admin/site-settings", (_req, res) => {
  res.json(getSiteSettings());
});

app.put("/api/admin/site-settings", (req, res) => {
  const submitted = req.body || {};
  const allowedKeys = Object.keys(defaultSiteSettings);
  const upsertSetting = db.prepare(`
    INSERT INTO website_settings (setting_key, setting_value)
    VALUES (?, ?)
    ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value
  `);

  const saveSettings = db.transaction((entries) => {
    entries.forEach(([key, value]) => {
      upsertSetting.run(key, value);
    });
  });

  const sanitizedEntries = allowedKeys.map((key) => {
    const value = typeof submitted[key] === "string" ? submitted[key].trim() : "";
    return [key, value || defaultSiteSettings[key]];
  });

  saveSettings(sanitizedEntries);
  res.json({ ok: true, settings: getSiteSettings() });
});

app.get("/api/admin/cars", (_req, res) => {
  res.json(getCars(true));
});

app.get("/api/admin/homepage-cards", (_req, res) => {
  res.json(getHomepageCards(true));
});

app.post("/api/admin/homepage-cards", (req, res) => {
  const {
    id,
    eyebrow,
    eyebrowNo,
    title,
    titleNo,
    body,
    bodyNo,
    items,
    itemsNo,
    linkLabel,
    linkLabelNo,
    linkHref,
    theme,
    isActive
  } = req.body || {};

  if (!id || !eyebrow || !title || !body || !linkLabel || !linkHref || !theme) {
    return res.status(400).json({ error: "Missing required card fields." });
  }

  try {
    db.prepare(`
      INSERT INTO homepage_cards (
        id, eyebrow, eyebrow_no, title, title_no, body, body_no, items_json, items_json_no, link_label, link_label_no, link_href, theme, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      String(id).trim(),
      String(eyebrow).trim(),
      String(eyebrowNo || eyebrow).trim(),
      String(title).trim(),
      String(titleNo || title).trim(),
      String(body).trim(),
      String(bodyNo || body).trim(),
      JSON.stringify(items || []),
      JSON.stringify(itemsNo || items || []),
      String(linkLabel).trim(),
      String(linkLabelNo || linkLabel).trim(),
      String(linkHref).trim(),
      String(theme).trim(),
      isActive === false ? 0 : 1
    );
  } catch (error) {
    if (String(error.message).includes("UNIQUE")) {
      return res.status(409).json({ error: "A card with that ID already exists." });
    }

    return res.status(500).json({ error: "Could not create card." });
  }

  res.status(201).json({ ok: true });
});

app.put("/api/admin/homepage-cards/:id", (req, res) => {
  const existing = db.prepare("SELECT id FROM homepage_cards WHERE id = ?").get(req.params.id);

  if (!existing) {
    return res.status(404).json({ error: "Card not found." });
  }

  const {
    eyebrow,
    eyebrowNo,
    title,
    titleNo,
    body,
    bodyNo,
    items,
    itemsNo,
    linkLabel,
    linkLabelNo,
    linkHref,
    theme,
    isActive
  } = req.body || {};

  if (!eyebrow || !title || !body || !linkLabel || !linkHref || !theme) {
    return res.status(400).json({ error: "Missing required card fields." });
  }

  db.prepare(`
    UPDATE homepage_cards
    SET eyebrow = ?, eyebrow_no = ?, title = ?, title_no = ?, body = ?, body_no = ?, items_json = ?, items_json_no = ?, link_label = ?, link_label_no = ?, link_href = ?, theme = ?, is_active = ?
    WHERE id = ?
  `).run(
    String(eyebrow).trim(),
    String(eyebrowNo || eyebrow).trim(),
    String(title).trim(),
    String(titleNo || title).trim(),
    String(body).trim(),
    String(bodyNo || body).trim(),
    JSON.stringify(items || []),
    JSON.stringify(itemsNo || items || []),
    String(linkLabel).trim(),
    String(linkLabelNo || linkLabel).trim(),
    String(linkHref).trim(),
    String(theme).trim(),
    isActive === false ? 0 : 1,
    req.params.id
  );

  res.json({ ok: true });
});

app.delete("/api/admin/homepage-cards/:id", (req, res) => {
  const existing = db.prepare("SELECT id FROM homepage_cards WHERE id = ?").get(req.params.id);

  if (!existing) {
    return res.status(404).json({ error: "Card not found." });
  }

  db.prepare("DELETE FROM homepage_cards WHERE id = ?").run(req.params.id);
  res.status(204).end();
});

app.post("/api/admin/cars", (req, res) => {
  const { id, category, name, price, tagline, summary, overview, specs, features, gallery, meta, accent, isActive } = req.body || {};

  if (!id || !category || !name || !tagline || !summary || !overview || !accent || !Number.isFinite(Number(price))) {
    return res.status(400).json({ error: "Missing required car fields." });
  }

  try {
    db.prepare(`
      INSERT INTO car_inventory (
        id, category, name, price, tagline, summary, overview, specs_json, features_json, gallery_json, meta_json, accent, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      String(id).trim(),
      String(category).trim(),
      String(name).trim(),
      Number(price),
      String(tagline).trim(),
      String(summary).trim(),
      String(overview).trim(),
      JSON.stringify(specs || {}),
      JSON.stringify(features || []),
      JSON.stringify(gallery || []),
      JSON.stringify(meta || []),
      String(accent).trim(),
      isActive === false ? 0 : 1
    );
  } catch (error) {
    if (String(error.message).includes("UNIQUE")) {
      return res.status(409).json({ error: "A car with that ID already exists." });
    }

    return res.status(500).json({ error: "Could not create car." });
  }

  res.status(201).json({ ok: true, car: getCarById(String(id).trim(), true) });
});

app.put("/api/admin/cars/:id", (req, res) => {
  const existing = getCarById(req.params.id, true);

  if (!existing) {
    return res.status(404).json({ error: "Car not found." });
  }

  const { category, name, price, tagline, summary, overview, specs, features, gallery, meta, accent, isActive } = req.body || {};

  if (!category || !name || !tagline || !summary || !overview || !accent || !Number.isFinite(Number(price))) {
    return res.status(400).json({ error: "Missing required car fields." });
  }

  db.prepare(`
    UPDATE car_inventory
    SET category = ?, name = ?, price = ?, tagline = ?, summary = ?, overview = ?, specs_json = ?, features_json = ?, gallery_json = ?, meta_json = ?, accent = ?, is_active = ?
    WHERE id = ?
  `).run(
    String(category).trim(),
    String(name).trim(),
    Number(price),
    String(tagline).trim(),
    String(summary).trim(),
    String(overview).trim(),
    JSON.stringify(specs || {}),
    JSON.stringify(features || []),
    JSON.stringify(gallery || []),
    JSON.stringify(meta || []),
    String(accent).trim(),
    isActive === false ? 0 : 1,
    req.params.id
  );

  res.json({ ok: true, car: getCarById(req.params.id, true) });
});

app.delete("/api/admin/cars/:id", (req, res) => {
  const existing = getCarById(req.params.id, true);

  if (!existing) {
    return res.status(404).json({ error: "Car not found." });
  }

  db.prepare("DELETE FROM car_inventory WHERE id = ?").run(req.params.id);
  res.status(204).end();
});

app.listen(port, () => {
  if (usingDefaultAdminPassword) {
    console.log("Admin login is using the default password. Set ADMIN_PASSWORD or ADMIN_PASSWORD_HASH before deployment.");
    console.log(`Example password hash for 'change-me-now': ${createPasswordHash("change-me-now")}`);
  }
  console.log(`Prestige Auto server running at http://localhost:${port}`);
});
