import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export const vendorDashboard = async (req, res) => {
  const orders = await Order.find({ vendor: req.session.user.id })
    .populate('product')
    .populate('supplier');
  res.render('vendorDashboard', {
    vendor: req.session.user,
    orders
  });
};

export const searchProducts = async (req, res) => {
  const q = req.query.q || '';
  const products = await Product.find(
    q ? { name: new RegExp(q, 'i') } : {}
  ).populate('supplier', 'shopName name');
  res.render('vendorSearch', { q, products });
};

export const placeOrder = async (req, res) => {
  try {
    const { productId, quantity, shippingAddress } = req.body;

    const product = await Product.findById(productId).populate('supplier');
    if (!product) {
      req.flash('error_msg', 'Product not found');
      return res.redirect('/vendor/dashboard');
    }

    if (product.quantityAvailable < quantity) {
      req.flash('error_msg', 'Insufficient quantity');
      return res.redirect(`/vendor/search?q=${product.name}`);
    }

    const totalAmount = product.price * quantity;

    const order = await Order.create({
      vendor: req.session.user.id,
      supplier: product.supplier._id,
      product: product._id,
      quantity,
      totalAmount,
      shippingAddress,
      vendorShopName: req.session.user.shopName
    });

    await Product.updateOne({ _id: product._id }, { $inc: { quantityAvailable: -quantity } });

    req.flash('success_msg', `Order placed. ID: ${order._id}`);
    res.redirect('/vendor/dashboard');
  } catch (err) {
    req.flash('error_msg', err.message);
    res.redirect('/vendor/dashboard');
  }
};

export const vendorOrders = async (req, res) => {
  const orders = await Order.find({ vendor: req.session.user.id })
    .populate('product')
    .populate('supplier');
  res.render('ordersVendor', { orders });
};
