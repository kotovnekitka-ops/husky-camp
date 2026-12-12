// Управление вкладками с клавиатуры: стрелки, Home и End.
export function initTabKeyboard() {
  document.querySelectorAll('[role="tablist"]').forEach((tabList) => {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

    tabList.addEventListener("keydown", (event) => {
      const keys = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"];
      if (!keys.includes(event.key)) return;

      event.preventDefault();
      let index = tabs.indexOf(document.activeElement);

      if (event.key === "Home") {
        index = 0;
      } else if (event.key === "End") {
        index = tabs.length - 1;
      } else {
        const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
        index = (index + (forward ? 1 : -1) + tabs.length) % tabs.length;
      }

      tabs[index].focus();
      tabs[index].click();
    });
  });
}
