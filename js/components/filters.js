import { sorted } from "./sort.js";

export function countsFilters(items) {
  const counts = {
    pendant: 0,
    ceiling: 0,
    overhead: 0,
    point: 0,
    nightlights: 0,
  };

  items.forEach((item) => {
    item.type.forEach((type) => {
      if (counts[type] !== undefined) {
        counts[type]++;
      }
    });
  });

  const chekboxCount = document.querySelectorAll(".custom-checkbox__count");

  chekboxCount.forEach((span) => {
    const checkbox = span
      .closest(".custom-checkbox")
      ?.querySelector(".custom-checkbox__field");
    if (checkbox) {
      const type = checkbox.value;
      if (counts[type] !== undefined) {
        span.textContent = counts[type];
      }
    }
  });
}

export function initFilters(catalogState, renderCatalog) {
  const checkboxes = document.querySelectorAll(".custom-checkbox__field");
  const statusRadios = document.querySelectorAll('input[name="status"]');

  function applyFilters() {
    const selectedType = Array.from(checkboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const selectedStatus = document.querySelector(
      'input[name="status"]:checked',
    ).value;

    catalogState.filters.types = selectedType;
    catalogState.filters.status = selectedStatus;
    catalogState.currentPage = 1;
    renderCatalog();
  }

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", applyFilters);
  });

  statusRadios.forEach((radio) => {
    radio.addEventListener("change", applyFilters);
  });

  const resetBtn = document.querySelector(".catalog-form__reset");

  resetBtn.addEventListener("click", (e) => {
    e.preventDefault();
    checkboxes.forEach((cb) => (cb.checked = false));

    const radios = document.querySelectorAll('input[name="status"]');
    radios.forEach((radio) => {
      if (radio.value === "all-item") radio.checked = true;
    });

    catalogState.filters.types = [];
    catalogState.filters.status = "all-item";
    catalogState.currentPage = 1;
    renderCatalog();
  });
}