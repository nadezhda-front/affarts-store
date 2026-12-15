export function sorted(items, sortType) {
    const copy = [...items];
    if(sortType === "price-min"){
        copy.sort((a, b) => a.price.new - b.price.new);
    }   else if(sortType === "price-max"){
        copy.sort((a, b) => b.price.new - a.price.new);
    } else if(sortType === "rating-max"){
        copy.sort((a, b) => b.rating - a.rating);
    }

    return copy;
}

export function initSort(catalogState, renderCatalog) {
    const sortSelect = document.querySelector('.catalog__sort-select');
    sortSelect.addEventListener("change", () => {
        catalogState.sort = sortSelect.value;
        catalogState.currentPage = 1;
        renderCatalog();
    });
}