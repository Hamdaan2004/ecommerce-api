// Shared application state
const users = [];
const products = [
  { id: 1, name: "Premium Wireless Headphones", description: "Noise-canceling over-ear headphones", price: 199.99, stock: 10 },
  { id: 2, name: "Mechanical Gaming Keyboard", description: "RGB backlit mechanical keyboard", price: 89.49, stock: 5 },
  { id: 3, name: "UltraWide Productivity Monitor", description: "34-inch curved IPS monitor", price: 449.99, stock: 2 }
];
const carts = {}; 
const orders = [];

module.exports = { users, products, carts, orders };