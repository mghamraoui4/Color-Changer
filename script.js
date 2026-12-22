document.addEventListener("DOMContentLoaded", () => {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // Génère un code hexadécimal aléatoire, ex. "#a3f2c1"
  function getRandomColor() {
    const hex = Math.floor(Math.random() * 0x1000000).toString(16);
    return `#${hex.padStart(6, "0")}`;
  }

  changeColorBtn.addEventListener("click", () => {
    colorBox.style.backgroundColor = getRandomColor();
  });
});
