/**
 * Names the clicked project's picture so the browser can carry it over to the
 * case study, where it turns to colour. Browsers without cross-page view
 * transitions simply load the page.
 */
export function morph(image) {
  document.querySelectorAll("[data-morph]").forEach((el) => {
    el.style.viewTransitionName = "";
    delete el.dataset.morph;
  });
  if (!image) return;
  image.dataset.morph = "";
  image.style.viewTransitionName = "project-shot";
}
