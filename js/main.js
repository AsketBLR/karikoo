(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) return;

  const setExpanded = (value) => toggle.setAttribute("aria-expanded", String(value));

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    setExpanded(isOpen);
  });

  // Close on link click (mobile)
  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    nav.classList.remove("is-open");
    setExpanded(false);
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-nav]") || e.target.closest("[data-nav-toggle]")) return;
    nav.classList.remove("is-open");
    setExpanded(false);
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    nav.classList.remove("is-open");
    setExpanded(false);
  });
})();