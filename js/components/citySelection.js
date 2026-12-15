export function citySelection() {
  const cityEl = document.querySelector(".location__city");
  const sublinkEl = document.querySelector(".location__sublink");
  const cityNameEl = document.querySelector(".location__city-name");
  const sublistEl = document.querySelector(".location__sublist");

  cityEl.addEventListener("click", (e) => {
    e.preventDefault();
    cityEl.classList.toggle("location__city--active");
  });

  sublistEl.addEventListener("click", (e) => {
    e.preventDefault();
    const target = e.target.closest(".location__sublink");
    if (!target) return;
    const cityName = e.target.textContent.trim();
    cityNameEl.textContent = cityName;
    cityEl.classList.remove("location__city--active");
  });
}
