export const ensureAuthenticated = (req, res, next) => {
  if (req.session.user) return next();
  req.flash('error_msg', 'Please log in first');
  return res.redirect('/login');
};

export const ensureRole = (...roles) => {
  return (req, res, next) => {
    if (!req.session.user) {
      req.flash('error_msg', 'Please log in first');
      return res.redirect('/login');
    }
    if (!roles.includes(req.session.user.role)) {
      req.flash('error_msg', 'Not authorized');
      return res.redirect('/');
    }
    next();
  };
};
