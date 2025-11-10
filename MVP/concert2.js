// ==== Simple Star Rating ====
const stars = document.querySelectorAll(".rating i");

stars.forEach((star, index) => {
  star.addEventListener("mouseover", () => highlightStars(index));
  star.addEventListener("mouseout", resetStars);
  star.addEventListener("click", () => selectStars(index));
});

let selected = -1;

function highlightStars(index) {
  stars.forEach((s, i) => {
    s.classList.toggle("hover", i <= index);
  });
}

function resetStars() {
  stars.forEach((s, i) => {
    s.classList.remove("hover");
    s.classList.toggle("selected", i <= selected);
  });
}

function selectStars(index) {
  selected = index;
  resetStars();
}

// وقتی دکمه Cart کلیک می‌شود، به صفحه BuyTickets.html هدایت می‌کند
document.addEventListener("DOMContentLoaded", () => {
  const cartBtn = document.querySelector(".cart-btn");
  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      window.location.href = "ticketdefult.html";
    });
  }
});
