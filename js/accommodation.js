// Выбор номера и отображение цены из config.js.
export function formatPrice(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return "Стоимость уточняется";
  }

  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}

export function initAccommodation(prices) {
  const buttons = Array.from(document.querySelectorAll("[data-room]"));
  const panel = document.getElementById("room-panel");
  const title = document.getElementById("room-title");
  const price = document.querySelector("[data-camp-price]");
  const names = {
    double: "Двухместное размещение",
    triple: "Трёхместное размещение",
  };
  let selectedRoom = "double";

  function selectRoom(button) {
    selectedRoom = button.dataset.room;
    title.textContent = names[selectedRoom];
    price.textContent = formatPrice(prices?.[selectedRoom]);
    panel.setAttribute("aria-labelledby", button.id);

    buttons.forEach((item) => {
      const selected = item === button;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => selectRoom(button));
  });
  selectRoom(buttons.find((button) => button.dataset.room === selectedRoom));

  // Окно бронирования получает текущее название выбранного номера.
  return () => ({ type: selectedRoom, title: names[selectedRoom] });
}
