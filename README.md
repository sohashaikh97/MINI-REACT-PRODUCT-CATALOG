# MINI-REACT-PRODUCT-CATALOG
A simple and responsive kids T-shirt product catalog built with React.
This project demonstrates reusable components, props, and state management using React's `useState` hook.

## Features

- **Product Catalog:** Displays 9 different kids' T-shirt designs.
- **Reusable Product Cards:** Each product is displayed using a reusable `TShirtCard` component.
- **Add to Cart:** Add products to the shopping cart with a button.
- **Cart Counter:** Shows the total number of added items in the header.
- **Shopping Cart Section:** Displays the added products with their images, names, and prices.
- **Product Added Message:** Displays a confirmation message when a product is added.

## Technologies Used

- **React.js** – Building the user interface and reusable components.
- **JavaScript (ES6)** – Application logic and array methods.
- **HTML5** – Website structure through JSX.
- **CSS3** – Styling and layout.
- **Vite** – React development environment and build tool.

## React Concepts Used

- `useState` hook for managing cart items.
- Components for organizing the application.
- Props for passing product information between components.
- `map()` for displaying products dynamically.
- Event handling with `onClick`.
- Array spread operator for updating cart state.

## Project Structure


my-react-app/
│
├── public/
│   └── images/
│       ├── marvel.jpg
│       ├── floral.jpg
│       ├── dora.jpg
│       ├── tj.jpg
│       ├── lt.jpg
│       ├── sp.jpg
│       ├── bm.jpg
│       ├── barbie.jpg
│       └── disney.jpg
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│   └── productcard.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js


## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository


git clone 
https://github.com/your-username/mini-store-react-tshirt-cart.git


### 2. Open the Project Folder


cd mini-store-react-tshirt-cart


### 3. Install Dependencies


npm install


### 4. Start the Development Server


npm run dev


Open the local URL provided by Vite in your browser.

## Important Notes

- Product images are stored inside `public/images/`.
- The shopping cart uses React state to display added products.
- This is a frontend practice project. It does not include a backend, database, user authentication, or payment system.

## Purpose

This project was created to practice React fundamentals, especially components, props, event handling, and state management through a simple shopping cart application.
