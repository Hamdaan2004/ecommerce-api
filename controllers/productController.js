const { products } = require('../models/mockDb');


const getProducts = async (req, res) => {
  const { search } = req.query;
  if (search) {
    const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    return res.json(filtered);
  }
  res.json(products);
};


const createProduct = async (req, res) => {
  const { name, description, price, stock } = req.body;

  if (!name || !price || stock === undefined) {
    return res.status(400).json({ message: "Please provide name, price, and stock quantity" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    description: description || "",
    price: parseFloat(price),
    stock: parseInt(stock)
  };

  products.push(newProduct);
  res.status(201).json({ message: "Product added successfully", product: newProduct });
};

module.exports = { getProducts, createProduct };
