export default class ProductCard {
  constructor(item) {
    this.item = item;
  }

  getRenderCard() {
    const cardEl = document.createElement("div");
    cardEl.classList.add("product-card");

    const cardVisual = document.createElement("div");
    cardVisual.classList.add("product-card__visual");

    const imgEl = document.createElement("img");
    imgEl.classList.add("product-card__img");
    imgEl.src = this.item.image.replace("../", "");
    imgEl.alt = "Изображение товара";

    const cardMore = document.createElement("div");
    cardMore.classList.add("product-card__more");

    const linkBasketEl = document.createElement("a");
    linkBasketEl.classList.add("product-card__link", "btn", "btn--icon");
    linkBasketEl.dataset.id = this.item.id;

    const linkNameEl = document.createElement("span");
    linkNameEl.classList.add("btn__text");
    linkNameEl.textContent = "В корзину";

    const basketSvg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg",
    );
    basketSvg.setAttribute("width", "24");
    basketSvg.setAttribute("height", "24");
    basketSvg.setAttribute("aria-hidden", "true");

    const basketUse = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "use",
    );
    basketUse.setAttribute("href", "images/sprite.svg#icon-basket");
    basketSvg.appendChild(basketUse);

    linkBasketEl.append(linkNameEl, basketSvg);

    const secondaryLinkEl = document.createElement("a");
    secondaryLinkEl.classList.add(
      "product-card__link",
      "btn",
      "btn--secondary",
    );

    const textLinkEl = document.createElement("span");
    textLinkEl.classList.add("btn__text");
    textLinkEl.textContent = "Подробнее";

    secondaryLinkEl.appendChild(textLinkEl);

    cardMore.append(linkBasketEl, secondaryLinkEl);
    cardVisual.append(imgEl, cardMore);

    const cardInfo = document.createElement("div");
    cardInfo.classList.add("product-card__info");

    const titleEl = document.createElement("h2");
    titleEl.classList.add("product-card__title");
    titleEl.textContent = this.item.name;

    const cardOld = document.createElement("span");
    cardOld.classList.add("product-card__old");

    const cardOldName = document.createElement("span");
    cardOldName.classList.add("product-card__old-number");
    cardOldName.textContent = this.item.price.old;

    const cardOldAdd = document.createElement("span");
    cardOldAdd.classList.add("product-card__old-add");
    cardOldAdd.textContent = "₽";

    cardOld.append(cardOldName, cardOldAdd);

    const cardPrice = document.createElement("span");
    cardPrice.classList.add("product-card__price");

    const cardPriceName = document.createElement("span");
    cardPriceName.classList.add("product-card__price-number");
    cardPriceName.textContent = this.item.price.new;

    const cardPriceAdd = document.createElement("span");
    cardPriceAdd.classList.add("product-card__price-add");
    cardPriceAdd.textContent = "₽";

    cardPrice.append(cardPriceName, cardPriceAdd);

    const tooltipEl = document.createElement("div");
    tooltipEl.classList.add("product-card__tooltip", "tooltip");

    const tooltipBtn = document.createElement("button");
    tooltipBtn.classList.add("tooltip__btn");
    tooltipBtn.setAttribute("aria-label", "Показать подсказку");

    const iconSvg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg",
    );
    iconSvg.setAttribute("width", "5");
    iconSvg.setAttribute("height", "10");
    iconSvg.setAttribute("aria-hidden", "true");

    const iconUse = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "use",
    );
    iconUse.setAttribute("href", "images/sprite.svg#icon-i");
    iconSvg.appendChild(iconUse);

    tooltipBtn.appendChild(iconSvg);

    const tooltipContent = document.createElement("div");
    tooltipContent.classList.add("tooltip__content");

    const tooltipText = document.createElement("span");
    tooltipText.classList.add("tooltip__text");
    tooltipText.textContent = "Наличие товара по городам:";

    const tooltipList = document.createElement("ul");
    tooltipList.className = "tooltip__list";

    const cityNames = {
      moscow: "Москва",
      orenburg: "Оренбург",
      saintPetersburg: "Санкт-Петербург",
    };

    Object.keys(this.item.availability).forEach((key) => {
      const countEl = this.item.availability[key];
      const cityName = cityNames[key] || key;

      const liEl = document.createElement("li");
      liEl.classList.add("tooltip__item");

      const textSpan = document.createElement("span");
      textSpan.classList.add("tooltip__text");
      textSpan.textContent = `${cityName}: `;

      const countSpan = document.createElement("span");
      countSpan.classList.add("tooltip__count");
      countSpan.textContent = countEl;
      textSpan.append(countSpan);

      liEl.appendChild(textSpan);

      tooltipList.appendChild(liEl);
    });
    tooltipContent.append(tooltipText, tooltipList);
    tooltipEl.append(tooltipBtn, tooltipContent);

    setTimeout(() => {
      tippy(tooltipBtn, {
        content: tooltipContent.innerHTML,
        allowHTML: true,
        theme: "lightwhite",
      });
    }, 0);

    cardInfo.append(titleEl, cardOld, cardPrice, tooltipEl);

    cardEl.append(cardVisual, cardInfo);

    return cardEl;
  }
}
