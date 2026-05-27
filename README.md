# Amazon Clone - E-Commerce Project

A fully functional e-commerce web application built with vanilla JavaScript, HTML, and CSS. This project mimics Amazon's core features including product browsing, shopping cart management, checkout, and order tracking.

## 📋 Project Overview

This is a learning project that demonstrates modern JavaScript practices, object-oriented programming, DOM manipulation, and local storage management. The application is fully responsive and works on desktop, tablet, and mobile devices.

## ✨ Features

### 🛒 Shopping
- **Product Grid Display** - Browse products with images, ratings, and prices
- **Add to Cart** - Select quantity and add items to your shopping cart
- **Dynamic Cart Counter** - Real-time cart quantity display in header
- **Product Details** - View product ratings, prices, and availability

### 💳 Checkout
- **Order Summary** - View all items in cart with prices
- **Delivery Options** - Choose between 3 delivery speeds (7, 3, or 1 day)
- **Payment Summary** - Automatic calculation of subtotal, tax, and shipping
- **Quantity Management** - Update or remove items from cart

### 📦 Order Management
- **Orders Page** - View purchase history
- **Tracking Page** - Track order status and estimated delivery dates
- **Order Persistence** - Orders saved in local storage

### 🎨 Design
- **Responsive Layout** - Mobile-first design approach
- **Amazon-style UI** - Familiar interface similar to Amazon.com
- **Professional Styling** - Clean and organized CSS structure

## 🏗️ Project Structure

```
javascript-amazon-project/
├── amazon.html                 # Main product listing page
├── checkout.html              # Shopping cart & checkout page
├── orders.html                # Orders history page
├── tracking.html              # Order tracking page
│
├── scripts/
│   ├── amazon.js              # Product grid rendering logic
│   ├── checkout.js            # Checkout page logic
│   ├── utils/
│   │   └── money.js           # Currency formatting utility
│   └── checkout/
│       ├── orderSummary.js    # Cart items display
│       └── paymentSummary.js  # Price calculations
│
├── data/
│   ├── products.js            # Product data & Product class
│   ├── cart.js                # Cart management logic
│   ├── cart-class.js          # Alternative cart implementation
│   ├── cart-oop.js            # OOP cart implementation
│   ├── deliveryOptions.js     # Delivery options data
│   └── backend-practice.js    # Practice backend code
│
├── styles/
│   ├── shared/
│   │   ├── general.css        # Global styles
│   │   └── amazon-header.css  # Header styling
│   └── pages/
│       ├── amazon.css         # Product page styles
│       ├── orders.css         # Orders page styles
│       ├── tracking.css       # Tracking page styles
│       └── checkout/
│           ├── checkout.css   # Checkout page styles
│           └── checkout-header.css
│
├── images/
│   ├── amazon-logo-white.png
│   ├── amazon-logo.png
│   ├── icons/                 # UI icons
│   ├── products/              # Product images
│   └── ratings/               # Star rating images
│
└── backend/
    └── products.json          # Product data (JSON format)
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No backend server required - runs entirely in the browser

### Installation

1. Clone or download the repository
2. Open `amazon.html` in your web browser
3. Start shopping!

### Local Storage
The application uses browser's `localStorage` to persist:
- Shopping cart items
- Delivery options selection
- Order history

## 💻 Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Responsive design with Flexbox
- **Vanilla JavaScript (ES6+)** - No frameworks or libraries
  - Classes and OOP principles
  - DOM manipulation
  - LocalStorage API
  - Fetch API (for loading products)
- **Google Fonts** - Roboto font for typography

## 🎯 Key Features Implementation

### Product Class
```javascript
class Product {
  getPrice()       // Format price in USD
  getStarsUrl()    // Return star rating image
  extraInfoHTML()  // Display product-specific info
}
```

### Cart Management
- Add/remove items
- Update quantities
- Persist to localStorage
- Calculate total price

### Delivery Options
- 7-day standard shipping (free)
- 3-day express shipping ($4.99)
- 1-day overnight shipping ($9.99)

### Price Calculations
- Automatic subtotal calculation
- Tax computation (10%)
- Delivery fee addition
- Total price calculation

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile devices (< 550px)
- Tablets (550px - 1050px)
- Desktop (> 1050px)

## 🔄 Data Flow

1. **Product Loading** → Products loaded from `products.js` or `products.json`
2. **Cart Management** → Items added/removed from cart in memory and localStorage
3. **Checkout** → User selects delivery option and reviews order summary
4. **Order Summary** → Final prices calculated with tax and shipping
5. **Order Persistence** → Orders saved for history and tracking

## 📝 Code Highlights

### Modular Architecture
- Separated concerns into different files
- Clean imports/exports using ES6 modules
- Reusable utility functions (currency formatting)
- Multiple cart implementations for learning purposes

### OOP Principles
- Product class with methods
- Encapsulation of cart logic
- Reusable component rendering functions

### Best Practices
- DRY (Don't Repeat Yourself) - Utility functions
- Semantic HTML
- BEM-like CSS naming conventions
- Proper event handling
- Local storage persistence

## 🎓 Learning Outcomes

This project demonstrates:
- Building a complete e-commerce application
- Advanced JavaScript DOM manipulation
- Working with complex data structures
- State management with localStorage
- Responsive web design
- Component-based thinking
- Code organization and modularity

## 🚦 Getting Started with Development

To modify or extend this project:

1. **Add New Products** - Edit `data/products.js` or update `backend/products.json`
2. **Modify Delivery Options** - Update `data/deliveryOptions.js`
3. **Customize Styling** - Edit files in `styles/` folder
4. **Change Pricing Logic** - Modify `scripts/checkout/paymentSummary.js`

## 📚 File Dependencies

```
amazon.html
├── amazon.js
│   ├── cart.js
│   ├── products.js
│   ├── money.js
│   └── amazon.css

checkout.html
├── checkout.js
│   ├── orderSummary.js
│   │   ├── cart.js
│   │   ├── products.js
│   │   └── deliveryOptions.js
│   └── paymentSummary.js
│       ├── cart.js
│       ├── deliveryOptions.js
│       └── money.js
```

## 🎨 Styling Architecture

- **general.css** - Base styles, colors, typography
- **amazon-header.css** - Header and navigation styling
- **Page-specific CSS** - Each page has its own stylesheet
- **Mobile-first approach** - Base styles for mobile, media queries for larger screens

## 🔐 Data Storage

- All data stored in browser's `localStorage`
- Cart items: `cart` key in localStorage
- JSON format for easy parsing and storage

## 🎯 Future Enhancements

Possible improvements:
- Backend integration with Node.js/Express
- Database implementation (MongoDB/PostgreSQL)
- User authentication system
- Payment gateway integration
- Product search and filtering
- User reviews and ratings
- Wishlist functionality
- Multiple language support

## ✅ Quality Checklist

- [x] Responsive design (mobile, tablet, desktop)
- [x] Cart functionality with persistence
- [x] Multiple delivery options
- [x] Price calculations with tax
- [x] Order tracking simulation
- [x] Clean code structure
- [x] Semantic HTML
- [x] Professional UI/UX

## 📄 License

This project is created for educational purposes.

---

**Created:** May 2026  
**Status:** Complete and functional

