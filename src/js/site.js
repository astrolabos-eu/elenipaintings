// Category filters (works and handmade) and contact-form prefill.
document.querySelectorAll("[data-filter-group]").forEach((group) => {
  const isWorks = group.dataset.filterGroup === "works";
  const items = isWorks
    ? document.querySelectorAll(".work[data-cat]")
    : document.querySelectorAll(".hm-card[data-cat]");
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-filter]");
    if (!btn) return;
    const cat = btn.dataset.filter;
    group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    items.forEach((el) => { el.hidden = cat !== "all" && el.dataset.cat !== cat; });
  });
});

const workField = document.getElementById("work-field");
function setWork(title) { if (workField && title) workField.value = title; }
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-work]");
  if (a) setWork(a.dataset.work);
});
const params = new URLSearchParams(location.search);
if (params.get("work")) setWork(params.get("work"));

// Back-to-top button: appears after scrolling down a bit.
const toTop = document.querySelector(".to-top");
if (toTop) {
  const show = () => { toTop.hidden = window.scrollY < 600; };
  window.addEventListener("scroll", show, { passive: true });
  show();
  toTop.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
}
