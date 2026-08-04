const MOCK_USERS = [
  {
    email: 'patient@test.com',
    password: 'patient123',
    role: 'patient',
    name: 'John Patient',
  },
  {
    email: 'insurer@test.com',
    password: 'insurer123',
    role: 'insurer',
    name: 'Jane Insurer',
  },
];

const login = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      role: user.role,
      email: user.email,
      name: user.name,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { login };
