require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
app.use(express.json());

// Global Endpoint Mappings
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

app.get('/', (req, res) => {
  res.json({ message: "E-commerce Engine Online" });
});


app.get('/', (req, res) => {
  res.json({ message: "E-commerce Engine Online" });
});

app.get('/success', (req, res) => {
  const sessionId = req.query.session_id;
  res.send(`
    <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1 style="color: #2ecc71;"> Payment Successful!</h1>
      <p>Thank you for your order. Your checkout session was processed cleanly.</p>
      <code style="background: #f4f4f4; padding: 5px 10px; border-radius: 4px;">Session ID: ${sessionId}</code>
    </div>
  `);
});

app.get('/cancel', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1 style="color: #e74c3c;"> Checkout Canceled</h1>
      <p>Your payment session was closed. No charges were made.</p>
    </div>
  `);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});