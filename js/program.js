// Переключение тренировочного дня и дня отдыха.
export function initProgram(programs) {
  const buttons = Array.from(document.querySelectorAll("[data-day]"));
  const panel = document.getElementById("schedule-panel");

  function showDay(button) {
    const rows = programs[button.dataset.day];
    const list = document.createElement("ol");
    list.className = "schedule";

    rows.forEach(([time, title, description]) => {
      const item = document.createElement("li");
      const timeElement = document.createElement("time");
      const content = document.createElement("div");
      const heading = document.createElement("strong");
      const text = document.createElement("p");

      timeElement.textContent = time;
      heading.textContent = title;
      text.textContent = description;
      content.append(heading, text);
      item.append(timeElement, content);
      list.append(item);
    });

    panel.replaceChildren(list);
    panel.setAttribute("aria-labelledby", button.id);

    buttons.forEach((item) => {
      const selected = item === button;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => showDay(button));
  });

  // Первоначальная программа также берётся из config.js.
  showDay(buttons.find((button) => button.dataset.day === "training"));
}
