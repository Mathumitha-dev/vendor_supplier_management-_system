import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const supplierDashboard = async (req, res) => {
  const products = await Product.find({ supplier: req.session.user.id });
  const orders = await Order.find({ supplier: req.session.user.id })
    .populate('product')
    .populate('vendor');
  res.render('supplierDashboard', {
    supplier: req.session.user,
    products,
    orders
  });
};

export const addProduct = async (req, res) => {
  try {
    const { name, price, quantityAvailable } = req.body;
    await Product.create({
      supplier: req.session.user.id,
      name,
      price,
      quantityAvailable
    });
    req.flash('success_msg', 'Product added');
    res.redirect('/supplier/dashboard');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/supplier/dashboard');
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findOne({ _id: id, supplier: req.session.user.id });
    if (!order) {
      req.flash('error_msg', 'Order not found');
      return res.redirect('/supplier/dashboard');
    }

    order.status = status;
    await order.save();

    req.flash('success_msg', `Order ${id} updated to ${status}`);
    res.redirect('/supplier/dashboard');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/supplier/dashboard');
  }
};
