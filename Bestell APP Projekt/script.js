const cart = [];
const cartState = { mobileCartOpen: false };

//#region Warenkorb Logik

function addToCart(food) {
  const existing = cart.find((i) => i.name === food.name);
  existing
    ? existing.quantity++
    : cart.push({
        name: food.name,
        price: food.price,
        img: food.image,
        quantity: 1,
      });
  renderCart();
}

function removeFromCart(name) {
  const index = cart.findIndex((i) => i.name === name);
  if (index !== -1) cart.splice(index, 1);
  renderCart();
}

function increaseQuantity(name) {
  const item = cart.find((i) => i.name === name);
  if (item) item.quantity++;
  renderCart();
}

function decreaseQuantity(name) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;
  item.quantity > 1 ? item.quantity-- : removeFromCart(name);
  renderCart();
}

//#endregion 

//#region Rendering

function renderCategory(dataArray, sectionId) {
  const section = document.getElementById(sectionId);
  const list = document.createElement("div");
  list.classList.add("product-list");

  dataArray.forEach((food) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = productCardTemplate(food);

    const btn = card.querySelector(".add-btn");
    const plusBtn = card.querySelector(".add-plus-btn");

    btn.onclick = () => {
      addToCart(food);
      updateAddButton(food.name, btn, plusBtn);
    };
    plusBtn.onclick = () => {
      increaseQuantity(food.name);
      updateAddButton(food.name, btn, plusBtn);
    };

    list.appendChild(card);
  });

  section.appendChild(list);
}
//#endregion

//#region Warenkorb Rendering

function renderCart() {
  clearCartUI();
  if (cart.length === 0) return renderEmptyCart();

  const subtotal = renderCartItems();
  renderCartSummary(subtotal);
  updateAllAddButtons();
  if (cartState.mobileCartOpen) renderMobileCart();
}

function clearCartUI() {
  document.getElementById("cart-content").innerHTML = "";
}

function renderEmptyCart() {
  document.getElementById("cart-content").innerHTML = emptyCartTemplate();
  document.getElementById("cart-summary").innerHTML = "";
}

function renderCartItems() {
  let subtotal = 0;

  cart.forEach((item) => {
    const price = parseFloat(item.price.replace(",", "."));
    subtotal += price * item.quantity;
    appendCartRow(item, price);
  });

  return subtotal;
}

function appendCartRow(item, price) {
  const row = document.createElement("div");
  row.classList.add("cart-row");

  row.innerHTML =
    item.quantity === 1
      ? cartItemSingleTemplate(item, price)
      : cartItemMultiTemplate(item, price);

  bindCartRowEvents(row, item.name);
  document.getElementById("cart-content").appendChild(row);
}

function bindCartRowEvents(row, name) {
  const trash = row.querySelector(".cart-trash");
  const plus = row.querySelector(".cart-plus");
  const minus = row.querySelector(".cart-minus");

  if (trash) trash.onclick = () => removeFromCart(name);
  if (plus) plus.onclick = () => increaseQuantity(name);
  if (minus) minus.onclick = () => decreaseQuantity(name);
}

function renderCartSummary(subtotal) {
  const delivery = 4.99;
  const total = subtotal + delivery;
  const summary = document.getElementById("cart-summary");

  summary.innerHTML = cartSummaryTemplate(subtotal, delivery, total);
  summary.querySelector(".buy-btn").onclick = handleBuyNow;
}

//#endregion

//#region Reponsive Warenkorb
function renderMobileCart() {
  const panel = document.getElementById("mobile-cart-panel");

  if (cart.length === 0) {
    panel.innerHTML = `<p>Your basket is empty.</p>`;
    return;
  }

  let html = "";
  cart.forEach((item) => {
    const price = parseFloat(item.price.replace(",", "."));
    html += `
      <div class="cart-row">
        <span>${item.quantity} × ${item.name}</span>
        <span class="cart-price">${(price * item.quantity).toFixed(2).replace(".", ",")}€</span>
      </div>
    `;
  });

  panel.innerHTML = html;
}

function toggleMobileCart() {
  const cartSection = document.getElementById("cart-section");
  cartSection.style.display = cartState.mobileCartOpen ? "flex" : "none";
}

//#endregion

//#region Buy Now Button

function handleBuyNow() {
  openOrderPopup();
  cartState.mobileCartOpen;
  toggleMobileCart();
  cart.length = 0;
  renderCart();
}

//#endregion

//#region ADD/ADDED Button 

function updateAddButton(name, btn, plusBtn) {
  const item = cart.find((i) => i.name === name);
  if (!item) {
    btn.textContent = "Add to basket";
    plusBtn.style.display = "none";
  } else {
    btn.textContent = `Added ${item.quantity}`;
    plusBtn.style.display = "inline-block";
  }
}

function updateAllAddButtons() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const name = card.querySelector(".product-name").textContent;
    updateAddButton(
      name,
      card.querySelector(".add-btn"),
      card.querySelector(".add-plus-btn"),
    );
  });
}

//#endregion

//#region Bestellung POP UP

function openOrderPopup() {
  document.getElementById("order-popup").style.display = "flex";
}

function closeOrderPopup() {
  document.getElementById("order-popup").style.display = "none";
}

//#endregion


//#region Renderall

function renderall() {
  const popupClose = document.querySelector(".popup-close");
  if (popupClose) popupClose.onclick = closeOrderPopup;

  renderCategory(burgers, "burger-section");
  renderCategory(pizzas, "pizza-section");
  renderCategory(salads, "salad-section");

  renderCart();
}

//#endregion

//#region Mobile Nav Bar

document.getElementById("mobile-cart-btn").onclick = () => {
  cartState.mobileCartOpen = !cartState.mobileCartOpen;
  toggleMobileCart();
};

//#endregion