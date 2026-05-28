export let cart;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }];
  }
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function isValidQuantity(quantity) {
  const quantityNumber = Number(quantity);
  return Number.isInteger(quantityNumber) && quantityNumber >= 1 && quantityNumber <= 99;
}

export function addToCart(productId, quantity = 1) {
  const quantityNumber = Number(quantity);

  if (!isValidQuantity(quantityNumber)) {
    return false;
  }

  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += quantityNumber;
  } else {
    cart.push({
      productId: productId,
      quantity: quantityNumber,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
  return true;
}

export function updateCartItemQuantity(productId, quantity) {
  const quantityNumber = Number(quantity);

  if (!isValidQuantity(quantityNumber)) {
    return false;
  }

  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (!matchingItem) {
    return false;
  }

  matchingItem.quantity = quantityNumber;
  saveToStorage();
  return true;
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
} 