import Order from '../models/Order.js';

export const getOrderById = async (req, res) => {
  const { id } = req.params;
  const order = await Order.findById(id).populate('product supplier vendor');
  if (!order) {
    req.flash('error_msg', 'Order not found');
    return res.redirect('/');
  }
  res.json(order); // or render a page if you want
};
