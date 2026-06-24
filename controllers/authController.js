const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const users = [];


const registerUser = async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password' });
  }

  
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Hash the password safely
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

 
  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword,
    role: role || 'customer' 
  };

  users.push(newUser);

  res.status(201).json({
    message: 'User registered successfully',
    user: { id: newUser.id, email: newUser.email, role: newUser.role }
  });
};


const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (user && (await bcrypt.compare(password, user.password))) {

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret_key',
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login successful',
      token: `Bearer ${token}`
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

module.exports = { registerUser, loginUser };
