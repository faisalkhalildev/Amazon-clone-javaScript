import {cart, removeFromCart, updateDeliveryOption, updateCartItemQuantity} from '../../data/cart.js';
import {products, getProduct} from '../../data/products.js';
import {formatCurrency} from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions, getDeliveryOption} from '../../data/deliveryOptions.js';
import {renderPaymentSummary} from './paymentSummary.js';

function isValidQuantity(value) {
  const quantityNumber = Number(value);
  return Number.isInteger(quantityNumber) && quantityNumber >= 1 && quantityNumber <= 99;
}

export function renderOrderSummary() {
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    const today = dayjs();
    const deliveryDate = today.add(
      deliveryOption.deliveryDays,
      'days'
    );
    const dateString = deliveryDate.format(
      'dddd, MMMM D'
    );

    cartSummaryHTML += `
      <div class="cart-item-container
        js-cart-item-container
        js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingProduct.name}
            </div>
            <div class="product-price">
              $${formatCurrency(matchingProduct.getPrice())}
            </div>
            <div class="product-quantity
              js-product-quantity-${matchingProduct.id}">
              <label for="quantity-input-${matchingProduct.id}">
                Quantity:
              </label>
              <input
                id="quantity-input-${matchingProduct.id}"
                class="quantity-input js-quantity-input"
                type="number"
                min="1"
                max="99"
                value="${cartItem.quantity}"
                data-product-id="${matchingProduct.id}">
              <button
                class="update-quantity-button button-secondary"
                data-product-id="${matchingProduct.id}">
                Update
              </button>
              <div class="quantity-error js-quantity-error-${matchingProduct.id}"></div>
              <span class="delete-quantity-link link-primary js-delete-link
                js-delete-link-${matchingProduct.id}"
                data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = '';

    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        'days'
      );
      const dateString = deliveryDate.format(
        'dddd, MMMM D'
      );

      const priceString = deliveryOption.priceCents === 0
        ? 'FREE'
        : `$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio"
            ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });

    return html;
  }

  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);

        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
        container.remove();

        renderPaymentSummary();
      });
    });

  document.querySelectorAll('.js-delivery-option')
    .forEach((element) => {
      element.addEventListener('click', () => {
        const {productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      });
    });

  document.querySelectorAll('.js-update-quantity-button')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        const quantityInput = document.querySelector(
          `.js-quantity-input[data-product-id="${productId}"]`
        );
        const errorMessage = document.querySelector(
          `.js-quantity-error-${productId}`
        );
        const quantityValue = quantityInput.value.trim();

        if (!isValidQuantity(quantityValue)) {
          errorMessage.textContent =
            'Please enter a whole number between 1 and 99.';
          quantityInput.classList.add('invalid-input');
          return;
        }

        errorMessage.textContent = '';
        quantityInput.classList.remove('invalid-input');

        const success = updateCartItemQuantity(productId, quantityValue);

        if (!success) {
          errorMessage.textContent =
            'Unable to update this item. Please choose a valid quantity.';
          return;
        }

        renderOrderSummary();
        renderPaymentSummary();
      });
    });

  document.querySelectorAll('.js-quantity-input')
    .forEach((input) => {
      input.addEventListener('input', () => {
        const productId = input.dataset.productId;
        const errorMessage = document.querySelector(
          `.js-quantity-error-${productId}`
        );

        if (errorMessage) {
          errorMessage.textContent = '';
        }

        input.classList.remove('invalid-input');
      });
    });
}