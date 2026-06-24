const { carts, products } = require('../models/mockDb');

const getCart = async (req, res) => {
  const userId = req.user.id;
  const userCart = carts[userId] || [];

  // Populate product info dynamically so the client sees item names/prices
  const populatedCart = userCart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      productId: item.productId,
      name: product ? product.name : "Unknown Product",
      price: product ? product.price : 0,
      quantity: item.quantity
    };
  });

  res.json({ items: populatedCart });
};


const addToCart = async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body;
  const qty = parseInt(quantity) || 1;

  const product = products.find(p => p.id === parseInt(productId));
  if (!product) return res.status(404).json({ message: "Product not found" });

  if (product.stock < qty) {
    return res.status(400).json({ message: `Insufficient stock. Only ${product.stock} units available.` });
  }

  if (!carts[userId]) carts[userId] = [];

  const existingItem = carts[userId].find(item => item.productId === product.id);

  if (existingItem) {
    if (product.stock < existingItem.quantity + qty) {
      return res.status(400).json({ message: "Cannot add more; exceeds available stock." });
    }
    existingItem.quantity += qty;
  } else {
    carts[userId].push({ productId: product.id, quantity: qty });
  }

  res.json({ message: "Item added to cart successfully", cart: carts[userId] });
};


const removeFromCart = async (req, res) => {
  const userId = req.user.id;
  const productId = parseInt(req.params.productId);

  if (!carts[userId]) return res.status(400).json({ message: "Cart is already empty" });

  carts[userId] = carts[userId].filter(item => item.productId !== productId);
  res.json({ message: "Item removed from cart", cart: carts[userId] });
};

module.exports = { getCart, addToCart, removeFromCart };
