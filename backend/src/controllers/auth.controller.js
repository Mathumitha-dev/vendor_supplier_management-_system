import User from '../models/User.js';

export const renderHome = (req, res) => {
  res.render('home');
};

export const renderLogin = (req, res) => {
  const role = req.query.role === 'supplier' ? 'supplier' : 'vendor';
  res.render('login', { role });
};

export const renderRegister = (req, res) => {
  const role = req.query.role === 'supplier' ? 'supplier' : 'vendor';
  res.render('register', { role });
};

export const register = async (req, res) => {
  try {
    const { role, name, shopName, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      req.flash('error_msg', 'Email already registered');
      return res.redirect(`/register?role=${role}`);
    }

    await User.create({ role, name, shopName, email, password });
    req.flash('success_msg', 'Registered successfully. Please login.');
    res.redirect(`/login?role=${role}`);
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect(`/register?role=${req.body.role || 'vendor'}`);
  }
};

export const login = async (req, res) => {
  try {
    const { role, email, password } = req.body;

    const user = await User.findOne({ email, role });
    if (!user || !(await user.matchPassword(password))) {
      req.flash('error_msg', 'Invalid credentials');
      return res.redirect(`/login?role=${role}`);
    }

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      shopName: user.shopName
    };

    if (user.role === 'vendor') return res.redirect('/vendor/dashboard');
    return res.redirect('/supplier/dashboard');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/login');
  }
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
};
