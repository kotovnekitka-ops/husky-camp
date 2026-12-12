// Открытие окна бронирования и переход к анкете организатора.
export function getHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export function initBooking(config, getSelectedRoom) {
  const dialog = document.getElementById("booking");
  const choice = document.getElementById("booking-room");
  const destination = document.getElementById("booking-destination");
  const bookingUrl = getHttpsUrl(config.bookingUrl);
  const newsUrl = getHttpsUrl(config.newsUrl) || "https://t.me/cfhusky";
  let opener = null;

  destination.href = bookingUrl || newsUrl;
  destination.textContent = bookingUrl ? "Перейти в анкету" : "Следить за анонсом";

  if (bookingUrl) {
    document.getElementById("booking-message").textContent =
      "Заполните анкету организатора. Условия и подтверждение места сообщит команда кэмпа.";
    document.getElementById("booking-status").textContent =
      "Вы перейдёте в анкету организатора.";
  }

  document.querySelectorAll("[data-book]").forEach((button) => {
    button.addEventListener("click", () => {
      opener = button;
      choice.textContent = getSelectedRoom().title;
      dialog.showModal();
    });
  });

  dialog.querySelector("[data-close]").addEventListener("click", () => {
    dialog.close();
  });

  // Нажатие на затемнение снаружи окна закрывает его.
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });

  dialog.addEventListener("close", () => opener?.focus());
}
