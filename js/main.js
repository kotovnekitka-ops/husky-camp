// Точка входа: подключает поведение отдельных частей страницы.
import { camp, dayPrograms } from "./config.js";
import { initNavigation } from "./navigation.js";
import { initProgram } from "./program.js";
import { initAccommodation } from "./accommodation.js";
import { initBooking } from "./booking.js";
import { initTabKeyboard } from "./tabs.js";

// Обновляем дату и место, только когда они заполнены в config.js.
if (camp.dates) {
  document.querySelectorAll("[data-camp-dates]").forEach((element) => {
    element.textContent = camp.dates;
  });
}

if (camp.location) {
  document.querySelectorAll("[data-camp-location]").forEach((element) => {
    element.textContent = camp.location;
  });
}

initNavigation();
initProgram(dayPrograms);
const getSelectedRoom = initAccommodation(camp.prices);
initBooking(camp, getSelectedRoom);
initTabKeyboard();

const gallery = document.getElementById("camp-gallery");
if (gallery) {
  const folder = gallery.dataset.folder || "./assets/images/camp/";
  const photos = (gallery.dataset.photos || "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => folder + name);

  const img = gallery.querySelector("img");
  const prevBtn = gallery.querySelector(".camp-prev");
  const nextBtn = gallery.querySelector(".camp-next");

  let current = 0;

  function render() {
    if (!photos.length || !img) return;
    img.src = photos[current];
  }

  render();

  prevBtn?.addEventListener("click", () => {
    if (!photos.length) return;
    current = (current - 1 + photos.length) % photos.length;
    render();
  });

  nextBtn?.addEventListener("click", () => {
    if (!photos.length) return;
    current = (current + 1) % photos.length;
    render();
  });
}