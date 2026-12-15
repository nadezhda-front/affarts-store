export default function accordionActiv() {
  const accordionEl = document.querySelector(".accordion");
  if (!accordionEl) return;

  accordionEl.addEventListener("click", (e) => {
    e.preventDefault();
    const btnEl = e.target.closest(".accordion__btn");
    if (!btnEl) return;

    const allBtns = accordionEl.querySelectorAll(".accordion__btn--active");
    allBtns.forEach((item) => {
      if (item !== btnEl) {
        item.classList.remove("accordion__btn--active");
      }
    });

    btnEl.classList.toggle("accordion__btn--active");
  });
}
