function productCardTemplate(food) {
  return `
    <img class="product-image" src="${food.image}" alt="${food.name}">
    <div class="product-info">
      <div class="product-header">
        <h3 class="product-name">${food.name}</h3>
        <span class="product-price">${food.price}</span>
      </div>
      <p class="product-ingredients">${food.ingredients}</p>
      <div class="product-bottom">
        <div class="add-group">
          <button class="add-btn">Add to basket</button>
          <button class="add-plus-btn" style="display:none;">+</button>
        </div>
      </div>
    </div>
  `;
}

function emptyCartTemplate() {
  return `
    <div class="cart-empty">
      <p class="empty-line1">Nothing here yet.</p>
      <p class="empty-line2">Go ahead and choose something delicious!</p>
      <img src="./img/shopping_cart.png" class="empty-cart-img">
    </div>
  `;
}

function cartItemSingleTemplate(item, priceNumber) {
  return `
    <div class="cart-left cart-left-single">
      <span class="cart-name">${item.quantity} × ${item.name}</span>

      <div class="cart-qty-box">
        <img src="./img/delete.png" class="cart-trash">
        <span class="cart-qty">1</span>
        <button class="cart-plus">+</button>
      </div>
    </div>

    <div class="cart-right">
      <span class="cart-price">
  ${(priceNumber * item.quantity).toFixed(2).replace(".", ",")}€
</span>

    </div>
  `;
}

function cartItemMultiTemplate(item, priceNumber) {
  return `
    <div class="cart-left cart-left-multi">
      <span class="cart-name">${item.quantity} × ${item.name}</span>

      <div class="cart-qty-box">
        <button class="cart-minus">-</button>
        <span class="cart-qty">${item.quantity}</span>
        <button class="cart-plus">+</button>
      </div>
    </div>

    <div class="cart-right">
      <img src="./img/delete.png" class="cart-trash">
      <span class="cart-price">
  ${(priceNumber * item.quantity).toFixed(2).replace(".", ",")}€
</span>

    </div>
  `;
}

function cartSummaryTemplate(subtotal, delivery, total) {
  return `
<p>Subtotal: ${subtotal.toFixed(2).replace(".", ",")}€</p>
<p>Delivery fee: ${delivery.toFixed(2).replace(".", ",")}€</p>
<h3>Total: ${total.toFixed(2).replace(".", ",")}€</h3>
<button class="buy-btn">Buy now (${total.toFixed(2).replace(".", ",")}€)</button>

  `;
}
