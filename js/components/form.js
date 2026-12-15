export default function iniForm() {
  const formEl = document.querySelector(".questions__form");
  const valid = new JustValidate(formEl);
  valid
    .addField("#name", [
      {
        rule: "required",
        errorMessage: "Введите Ваше имя",
      },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Минимальное длина три символа",
      },
      {
        rule: "maxLength",
        value: 20,
        errorMessage: "Максимальная длина двадцать символов",
      },
    ])
    .addField("#email", [
      { rule: "required", errorMessage: "Введите Вашу почту" },
      { rule: "email", errorMessage: "Почта введена не верно" },
    ])
    .addField("#agree", [
      { rule: "required", errorMessage: "Согласие обязательно" },
    ]);

  valid.onSuccess(() => {
    document
      .querySelectorAll(".just-validate-error-label")
      .forEach((el) => el.remove());

    const nameInput = document.querySelector("#name").value;
    const emailInput = document.querySelector("#email").value;
    const agreeInput = document.querySelector("#agree").checked;
    fetch("https://httpbin.org/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, agree }),
    })
      .then((response) => {
        if (response.ok) {
          renderModal("success", "Благодарим за обращение!");
        }
      })
      .catch(() => {
        renderModal("error", "Не удалось отправить обращение");
      });
  });

  function renderModal(type, message) {
    const questionsEl = document.querySelector(".questions");
    const messageEl = document.createElement("div");
    messageEl.classList.add("message");
    questionsEl.appendChild(messageEl);

    const contentEl = document.createElement("span");
    contentEl.classList.add("message__content");
    contentEl.textContent = message;
    messageEl.appendChild(contentEl);

    const btnEl = document.createElement("button");
    btnEl.classList.add("message__close");
    btnEl.type = "button";
    contentEl.appendChild(btnEl);
    const svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgEl.classList.add("main-menu__icon");
    svgEl.setAttribute("width", "24");
    svgEl.setAttribute("height", "24");
    const useEl = document.createElementNS("http://www.w3.org/2000/svg", "use");
    useEl.setAttribute("href", "images/sprite.svg#icon-close");
    svgEl.appendChild(useEl);
    btnEl.appendChild(svgEl);

    btnEl.addEventListener("click", () => {
      messageEl.remove();
    });
  }
}
