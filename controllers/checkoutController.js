const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { carts, products, orders } = require('../models/mockDb');

// @desc    Create a live Stripe Checkout Session
// @route   POST /api/cart/checkout
const processCheckout = async (req, res) => {
  const userId = req.user.id;
  const userCart = carts[userId];

  if (!userCart || userCart.length === 0) {
    return res.status(400).json({ message: "Your shopping cart is empty" });
  }

  try {
    const lineItems = [];

    // Build line items using trusted database records
    for (const item of userCart) {
      const product = products.find(p => p.id === item.productId);
      
      if (!product) {
        return res.status(404).json({ message: `Product ID ${item.productId} not found` });
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `${product.name} is out of stock.` });
      }

      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: product.name,
            description: product.description,
          },
          unit_amount: Math.round(product.price * 100), // Stripe counts prices in cents ($29.99 = 2999)
        },
        quantity: item.quantity,
      });
    }

    // Initialize the Stripe Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      // Where to redirect the user after payment success or cancel
      success_url: 'http://localhost:5000/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:5000/cancel',
      metadata: { userId: userId.toString() } 
    });

    // Clear user cart upon successful redirection build
    carts[userId] = [];

    res.status(200).json({
      message: "Stripe checkout session initialized successfully!",
      checkoutUrl: session.url // <-- This is the link to the real payment page!
    });

  } catch (error) {
    console.error("Stripe Error:", error);
    res.status(500).json({ message: "Payment checkout initialization failed", error: error.message });
  }
};

module.exports = { processCheckout };