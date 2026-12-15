import { menuOpen, menuClose } from "./components/mainMenu.js";
import { citySelection } from "./components/citySelection.js";
import loadData from "./components/loadData.js";
import { renderList, renderPagination } from "./components/rendetList.js";
import { renderDayProducts } from "./components/slider.js";
import { countsFilters, initFilters } from "./components/filters.js";
import { sorted, initSort } from "./components/sort.js";
import accordionActiv from "./components/accordion.js";
import iniBasket from "./components/basket.js";
import iniForm from "./components/form.js";

const catalogState = {
  items: [],
  filters: { types: [], status: "all-item" },
  sort: "price-min",
  currentPage: 1,
  pageSize: 6,
};

function renderCatalog() {
  // 1. Исходный массив
  let result = [...catalogState.items];

  // 2. Фильтрация
  if (catalogState.filters.types.length > 0) {
    result = result.filter((item) =>
      item.type.some((type) => catalogState.filters.types.includes(type)),
    );
  }

  if (catalogState.filters.status === "instock") {
    result = result.filter((item) =>
      Object.values(item.availability).some((count) => count > 0),
    );
  }

  // 3. Сортировка
  result = sorted(result, catalogState.sort);

  // 4. Пагинация
  const totalPages = Math.ceil(result.length / catalogState.pageSize);
  if (catalogState.currentPage > totalPages && totalPages > 0) {
    catalogState.currentPage = 1;
  }
  const start = (catalogState.currentPage - 1) * catalogState.pageSize;
  const pageItems = result.slice(start, start + catalogState.pageSize);

  // 5. Рендер карточек и пагинации
  renderList(pageItems);
  renderPagination(
    result.length,
    catalogState.currentPage,
    (page) => {
      catalogState.currentPage = page;
      renderCatalog();
    },
  );

  // Обновление счётчиков фильтров
  countsFilters(catalogState.items);
}

window.addEventListener("DOMContentLoaded", async () => {
  try {
    const data = await loadData();
    catalogState.items = data;
    renderCatalog();

    initFilters(catalogState, renderCatalog);
    renderDayProducts(data);
    countsFilters(data);
    initSort(catalogState, renderCatalog);

    menuOpen();
    menuClose();
    citySelection();
    accordionActiv();
    iniBasket(data);
    iniForm();
  } catch (error) {
    console.error(error);
  }
});