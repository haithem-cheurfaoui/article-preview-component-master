const btn = document.querySelector(".share-btn");
const popup = document.querySelector(".share-display");
const footer = document.querySelector(".card-footer");

btn.addEventListener("click", (e) => {
  e.preventDefault(); // important if using <a>
  popup.classList.toggle("active");
  footer.classList.toggle("active");
});
