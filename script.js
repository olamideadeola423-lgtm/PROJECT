
const ratingButtons = document.querySelectorAll(".rating-btn");
const submitButton = document.querySelector(".submit-btn");
const ratingCard = document.querySelector("#rating-card");
const thankYouCard = document.querySelector("#thank-you-card");
const ratingNumber = document.querySelector("#rating-number");

let selectedRating = 0;

ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    ratingButtons.forEach((btn) => btn.classList.remove("selected"));
    button.classList.add("selected");

    selectedRating = Number(button.dataset.rating);
    submitButton.disabled = false;
  });
});

submitButton.addEventListener("click", () => {
  if (selectedRating === 0) return;

  ratingNumber.textContent = selectedRating;
  // let rating = o ;
  // rating = button.textContent;
  ratingCard.classList.add("hidden");
  thankYouCard.classList.remove("hidden");
});