const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userDao = require('../dao/user');

const JWT_SECRET = process.env.JWT_SECRET || 'poc-signature-secret-change-in-production';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '24h';

async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const user = await userDao.findByUsername(username.trim());
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    res.json({
      success: true,
      token,
      user: {
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Login failed' });
  }
}

function logout(req, res) {
  // JWT is stateless; client discards token. Optionally blacklist token here if needed.
  res.json({ success: true, message: 'Logged out' });
}

module.exports = {
  login,
  logout,
};
