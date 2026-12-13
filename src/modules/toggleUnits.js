export function toggleUnits() {
    const button = document.querySelector(".toggle");

    button.addEventListener("click", () => {
        let temp = document.querySelector(".temperature");
        let symbolDiv = document.querySelector(".symbol");
        button.classList.toggle("celsius");
        if (button.classList.contains("celsius")) {
            button.textContent = `Toggle °C`;
            temp.textContent = (Number(temp.textContent) * 1.8) + 32;
            symbolDiv.textContent = `°F`;
        } else {
            button.textContent = `Toggle °F`;
            temp.textContent = (Number(temp.textContent) - 32) * (5/9);
            symbolDiv.textContent = `°C`;
        }
    })
}