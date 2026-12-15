import ProductCard from "./ProductCard.js";

export function renderDayProducts(items) {
  const dayItems = items.filter((item) => item.goodsOfDay === true);
  const sliderTrack = document.querySelector(".day-products__list");
  if (!sliderTrack) return;

  sliderTrack.innerHTML = "";

  dayItems.forEach((item) => {
    const cardInstance = new ProductCard(item);
    const cardHtml = cardInstance.getRenderCard();

    cardHtml.classList.add("product-card--small");

    const liEl = document.createElement("li");
    liEl.classList.add("day-products__item", "swiper-slide");

    liEl.appendChild(cardHtml);
    sliderTrack.appendChild(liEl);
  });

  initSwiper();
}

function initSwiper() {
  if (window.daySlider && window.daySlider.destroy) {
    window.daySlider.destroy(true, true);
  }

  window.daySlider = new Swiper(".day-products__slider", {
    spaceBetween: 20,
    slidesPerView: 4,
    navigation: {
      nextEl: ".day-products__navigation-btn--next",
      prevEl: ".day-products__navigation-btn--prev",
    },
  });
}
