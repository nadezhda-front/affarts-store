export default async function loadData() {
  try {
    const response = await fetch("./data/data.json");
    if (!response.ok) {
      throw new Error(`Ошибка загрузки: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    const errorEl = document.createElement("div");
    errorEl.classList.add("error-message");
    errorEl.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      padding: 16px 24px;
      background: #dc3545;
      color: #fff;
      font-size: 16px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000;
    `;
    errorEl.textContent = error.message;
    document.body.insertAdjacentElement("afterbegin", errorEl);

    setTimeout(() => errorEl.remove(), 5000);

    throw error;
  }
}