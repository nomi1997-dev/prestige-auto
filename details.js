const params = new URLSearchParams(window.location.search);
const carId = params.get("car");

const title = document.getElementById("car-title");
const summary = document.getElementById("car-summary");
const price = document.getElementById("car-price");
const tagline = document.getElementById("car-tagline");
const specList = document.getElementById("spec-list");
const overview = document.getElementById("car-overview");
const featureList = document.getElementById("feature-list");
const bookingDate = document.getElementById("booking-date");
const bookingTime = document.getElementById("booking-time");
const bookingForm = document.getElementById("booking-form");
const bookingConfirmation = document.getElementById("booking-confirmation");
const bidForm = document.getElementById("bid-form");
const bidConfirmation = document.getElementById("bid-confirmation");
const galleryMain = document.getElementById("gallery-main");
const gallerySecond = document.getElementById("gallery-second");
const galleryThird = document.getElementById("gallery-third");
const t = (key) => window.siteLanguage?.translate(key) || key;
const locale = () => window.siteLanguage?.locale?.() || "en-US";

let availability = [];
let car = null;

const formatCurrency = (value) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(value);

const showBookingMessage = (html, isError = false) => {
  bookingConfirmation.hidden = false;
  bookingConfirmation.innerHTML = html;
  bookingConfirmation.style.borderColor = isError ? "rgba(180, 35, 35, 0.35)" : "rgba(214, 107, 45, 0.22)";
};

const showBidMessage = (html, isError = false) => {
  bidConfirmation.hidden = false;
  bidConfirmation.innerHTML = html;
  bidConfirmation.style.borderColor = isError ? "rgba(180, 35, 35, 0.35)" : "rgba(214, 107, 45, 0.22)";
};

const renderMissingCar = () => {
  title.textContent = t("carNotFound");
  summary.textContent = t("carNotFoundBody");
  bookingForm.hidden = true;
  bidForm.hidden = true;
};

const renderCar = (selectedCar) => {
  car = selectedCar;
  document.title = `Prestige Auto | ${car.name}`;
  title.textContent = car.name;
  summary.textContent = car.summary;
  price.textContent = formatCurrency(car.price);
  tagline.textContent = car.tagline;
  overview.textContent = car.overview;
  specList.innerHTML = "";
  featureList.innerHTML = "";

  Object.entries(car.specs).forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "spec-item";
    item.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
    specList.appendChild(item);
  });

  car.features.forEach((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    featureList.appendChild(item);
  });

  [galleryMain, gallerySecond, galleryThird].forEach((node) => {
    node.className = "gallery-shot";
  });

  [galleryMain, gallerySecond, galleryThird].forEach((node, index) => {
    if (car.gallery[index]) {
      node.classList.add(car.gallery[index]);
    }
  });
};

const renderTimes = () => {
  bookingTime.innerHTML = `<option value="">${t("selectTime")}</option>`;
  const selected = availability.find((slot) => slot.date === bookingDate.value);

  if (!selected) {
    return;
  }

  selected.times.forEach((time) => {
    const option = document.createElement("option");
    option.value = String(time.id);
    option.textContent = time.value;
    bookingTime.appendChild(option);
  });
};

const loadAvailability = async () => {
  const response = await fetch(`/api/availability?carId=${encodeURIComponent(carId || "")}`);

  if (!response.ok) {
    showBookingMessage(`<p>${t("availabilityLoadError")}</p>`, true);
    return;
  }

  availability = await response.json();
  bookingDate.innerHTML = `<option value="">${t("selectDate")}</option>`;

  availability.forEach((slot) => {
    const option = document.createElement("option");
    option.value = slot.date;
    option.textContent = new Date(slot.date).toLocaleDateString(locale(), {
      weekday: "short",
      month: "long",
      day: "numeric"
    });
    bookingDate.appendChild(option);
  });
};

const loadCar = async () => {
  if (!carId) {
    renderMissingCar();
    return;
  }

  const response = await fetch(`/api/cars/${encodeURIComponent(carId)}`);

  if (!response.ok) {
    renderMissingCar();
    return;
  }

  renderCar(await response.json());
};

bookingDate.addEventListener("change", renderTimes);

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!car) {
    return;
  }

  const payload = {
    slotId: Number(bookingTime.value),
    carId: car.id,
    carName: car.name,
    customerName: document.getElementById("customer-name").value.trim(),
    customerEmail: document.getElementById("customer-email").value.trim(),
    customerPhone: document.getElementById("customer-phone").value.trim(),
    notes: document.getElementById("booking-notes").value.trim()
  };

  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    showBookingMessage(`<p>${data.error || t("bookingError")}</p>`, true);
    return;
  }

  showBookingMessage(`
    <h3>${t("bookingSuccess")}</h3>
    <p><strong>${data.booking.carName}</strong></p>
    <p>${data.booking.date} ${t("timeAt")} ${data.booking.time}</p>
    <p>${data.booking.customerName} | ${data.booking.customerEmail} | ${data.booking.customerPhone}</p>
  `);

  bookingForm.reset();
  bookingTime.innerHTML = `<option value="">${t("selectTime")}</option>`;
  await loadAvailability();
});

bidForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!car) {
    return;
  }

  const payload = {
    carId: car.id,
    customerName: document.getElementById("bid-customer-name").value.trim(),
    customerEmail: document.getElementById("bid-customer-email").value.trim(),
    customerPhone: document.getElementById("bid-customer-phone").value.trim(),
    bidAmount: Number(document.getElementById("bid-amount").value),
    notes: document.getElementById("bid-notes").value.trim()
  };

  const response = await fetch("/api/bids", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    showBidMessage(`<p>${data.error || t("bidError")}</p>`, true);
    return;
  }

  showBidMessage(`
    <h3>${t("bidSuccess")}</h3>
    <p><strong>${data.bid.carName}</strong></p>
    <p>${t("bidSuccessAmount")} ${formatCurrency(data.bid.bidAmount)}</p>
    <p>${t("bidSuccessBody")}</p>
  `);

  bidForm.reset();
});

Promise.all([loadCar(), loadAvailability()]).catch(() => {
  showBookingMessage(`<p>${t("pageLoadError")}</p>`, true);
});

window.addEventListener("site-language-change", async () => {
  if (car) {
    renderCar(car);
  }

  await loadAvailability();
});
