const cartBtn = document.getElementById("cart-btn");

const showHideCartSpan = document.getElementById("show-hide-cart");

const cartContainer = document.getElementById("cart-container");


let isCartShowing = false;

cartBtn.addEventListener("click", () => {
  isCartShowing = !isCartShowing;
  showHideCartSpan.textContent = isCartShowing ? "Hide" : "Show";
  cartContainer.style.display = isCartShowing ? "block" : "none";
});
