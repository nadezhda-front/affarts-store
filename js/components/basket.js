export default function iniBasket(items) {
  const basketBtn = document.querySelector(".header__user-btn");
  const basketEl = document.querySelector(".basket");
  basketBtn.addEventListener("click", (e) => {
    basketEl.classList.toggle("basket--active");
  });

  function getBasket() {
    try {
      return JSON.parse(localStorage.getItem("basket")) || [];
    } catch {
      return [];
    }
  }

  function saveBasket(basket) {
    localStorage.setItem("basket", JSON.stringify(basket));
  }

  function dataCounter() {
    const counterEl = document.querySelector(".header__user-count");
    counterEl.textContent = getBasket().length;
  }

  function renderBasket() {
    const basketList = document.querySelector(".basket__list");
    const basketEmptyBlock = document.querySelector(".basket__empty-block");
    const basketGet = getBasket();

    basketList.innerHTML = "";

    const oldLink = basketEl.querySelector(".basket__link");
    if (oldLink) oldLink.remove();

    if (basketGet.length === 0) {
      basketEmptyBlock.style.display = "block";
      return;
    } else {
      basketEmptyBlock.style.display = "none";
    }

    basketGet.forEach((item) => {
      if (!item) return;
      const liEl = document.createElement("li");
      liEl.classList.add("basket__item");

      const imgBlock = document.createElement("div");
      imgBlock.classList.add("basket__img");
      const imgEl = document.createElement("img");
      imgEl.src = item.image.replace("../", "");
      imgEl.alt = "Фотография товара";
      imgEl.width = 60;
      imgEl.height = 60;
      imgBlock.appendChild(imgEl);
      liEl.appendChild(imgBlock);

      const nameEl = document.createElement("span");
      nameEl.classList.add("basket__name");
      nameEl.textContent = item.name;
      liEl.appendChild(nameEl);

      const priseEl = document.createElement("span");
      priseEl.classList.add("basket__price");
      priseEl.textContent = `${item.price.new} руб`;
      liEl.appendChild(priseEl);

      const btnClose = document.createElement("button");
      btnClose.classList.add("basket__close");
      btnClose.type = "button";
      btnClose.dataset.id = item.id;
      const svgEl = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg",
      );
      svgEl.classList.add("main-menu__icon");
      svgEl.setAttribute("width", "24");
      svgEl.setAttribute("height", "24");
      const useEl = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "use",
      );
      useEl.setAttribute("href", "images/sprite.svg#icon-close");
      svgEl.appendChild(useEl);
      btnClose.appendChild(svgEl);
      liEl.appendChild(btnClose);
      basketList.appendChild(liEl);
    });

    basketList.querySelectorAll(".basket__close").forEach((btnEl) => {
      btnEl.addEventListener("click", (e) => {
        const idEl = Number(btnEl.dataset.id);
        const updat = getBasket().filter((el) => el.id !== idEl);
        saveBasket(updat);
        renderBasket();
        dataCounter();
      });
    });

    const basketLink = document.createElement("a");
    basketLink.classList.add("basket__link", "btn");
    basketLink.textContent = "Перейти к оформлению";
    basketEl.appendChild(basketLink);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn--icon");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const product = items.find((el) => el.id === id);
    if (!product) return;
    const basket = getBasket();
    basket.push(product);
    saveBasket(basket);
    renderBasket();
    dataCounter();
  });

  renderBasket();
  dataCounter();
}
