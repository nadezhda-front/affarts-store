import ProductCard from "./ProductCard.js";

export function renderList(items) {
  const listEl = document.querySelector(".catalog__list");
  listEl.innerHTML = "";

  items.forEach((item) => {
    const card = new ProductCard(item);
    const cardEl = card.getRenderCard();
    const liEl = document.createElement("li");
    liEl.classList.add("catalog__item");
    liEl.appendChild(cardEl);
    listEl.appendChild(liEl);
  });
}

export function renderPagination(totalItems, currentPage, onPageChange) {
  const pagination = document.querySelector(".catalog__pagination");
  const perPage = 6;
  const totalPages = Math.ceil(totalItems / perPage);

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const liElement = document.createElement("li");
    liElement.classList.add("catalog__pagination-item");
    const btnEl = document.createElement("button");
    btnEl.classList.add("catalog__pagination-link");
    btnEl.textContent = i;

    if (i === currentPage) {
      btnEl.classList.add("catalog__pagination-link--active");
    }

    btnEl.addEventListener("click", (e) => {
      e.preventDefault();
      onPageChange(i);
    });

    liElement.appendChild(btnEl);
    pagination.appendChild(liElement);
  }
}
