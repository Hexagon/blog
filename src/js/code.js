// A button on each code block that copies its text, from the docs theme of ombryt. Of a session
// ("$ command", then what it printed) the commands alone are copied, without the "$ ". No
// dependencies.
if (navigator.clipboard) {
  for (const pre of document.querySelectorAll("pre")) {
    const code = pre.querySelector("code");
    if (!code) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Copy";
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", async () => {
      let lines = code.textContent.replace(/\n$/, "").split("\n");
      if (lines[0].startsWith("$ ")) lines = lines.filter((l) => l.startsWith("$ ")).map((l) => l.slice(2));
      await navigator.clipboard.writeText(lines.join("\n"));
      button.textContent = "Copied";
      setTimeout(() => (button.textContent = "Copy"), 1500);
    });
    // The button stays in its corner when a wide block is scrolled sideways.
    pre.addEventListener("scroll", () => (button.style.translate = `${pre.scrollLeft}px`));
    pre.append(button);
  }
}
