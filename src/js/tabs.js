// Tabs for code blocks, from the docs theme of ombryt: <div class="tabs" data-labels="npm,pnpm">
// around the blocks shows one of them at a time, with a button for each label. A choice is made
// in every group that has the label, and is remembered in this browser. No dependencies.
addEventListener("DOMContentLoaded", () => {
  const groups = [];
  const saved = () => {
    try {
      return localStorage.getItem("tab");
    } catch {
      return null; // storage can be turned off
    }
  };
  for (const box of document.querySelectorAll(".tabs[data-labels]")) {
    if (box.querySelector(".tab-bar")) continue; // a script of the site's own has made its tabs
    const blocks = [...box.querySelectorAll(":scope > pre")];
    const labels = box.dataset.labels.split(",").map((l) => l.trim());
    const bar = document.createElement("div");
    bar.className = "tab-bar";
    bar.setAttribute("role", "tablist");
    const show = (label) => {
      const i = [...bar.children].findIndex((b) => b.textContent === label);
      if (i < 0) return;
      blocks.forEach((b, j) => (b.hidden = i !== j));
      [...bar.children].forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
    };
    blocks.forEach((_, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "tab");
      button.textContent = labels[i] || String(i + 1);
      button.addEventListener("click", () => {
        try {
          localStorage.setItem("tab", button.textContent);
        } catch {}
        // The clicked button stays where it is in the window when groups above it change height.
        const top = button.getBoundingClientRect().top;
        for (const show of groups) show(button.textContent);
        scrollBy(0, button.getBoundingClientRect().top - top);
      });
      bar.append(button);
    });
    if (!blocks.length) continue;
    box.prepend(bar);
    box.classList.add("ready");
    groups.push(show);
    show(bar.firstChild.textContent);
    show(saved());
  }
});
