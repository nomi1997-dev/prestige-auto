const bookingCarGrid = document.getElementById("booking-car-grid");
const t = (key) => window.siteLanguage?.translate(key) || key;

const formatCurrency = (value) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(value);

const showBookingCarsMessage = (text) => {
  bookingCarGrid.innerHTML = `<p>${text}</p>`;
};

const renderBookingCars = (cars) => {
  bookingCarGrid.innerHTML = "";

  if (cars.length === 0) {
    showBookingCarsMessage(t("noBookingCars"));
    return;
  }

  cars.forEach((car) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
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
    bookingCarGrid.appendChild(card);
  });
};

const loadBookingCars = async () => {
  if (window.location.protocol === "file:") {
    showBookingCarsMessage(t("bookingCarsFileMode"));
    return;
  }

  const response = await fetch("/api/cars");

  if (!response.ok) {
    showBookingCarsMessage(t("bookingCarsLoadError"));
    return;
  }

  renderBookingCars(await response.json());
};

loadBookingCars().catch(() => {
  showBookingCarsMessage(t("bookingCarsLoadError"));
});

window.addEventListener("site-language-change", () => {
  loadBookingCars().catch(() => {
    showBookingCarsMessage(t("bookingCarsLoadError"));
  });
});
