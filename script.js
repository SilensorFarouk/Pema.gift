const toggle = document.getElementById("contentsToggle");
const contents = document.getElementById("contents");
toggle.addEventListener("click", () => {
  const open = contents.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
contents.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    contents.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});
