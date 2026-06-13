const providers = [
  ['AuthService', '../src/modules/auth/auth.service'],
  ['JwtStrategy', '../src/modules/auth/strategies/jwt.strategy'],
  ['UsersService', '../src/modules/users/user.service'],
  ['AdminService', '../src/modules/admins/admin.service'],
  ['AdminRepository', '../src/repositories/admin.repository'],
  ['ProductRepository', '../src/repositories/product.repository'],
  ['VendorRepository', '../src/repositories/vendor.repository'],
  ['CartRepository', '../src/repositories/cart.repository'],
  ['ProductService', '../src/modules/products/product.service'],
  ['VendorService', '../src/modules/vendors/vendor.service'],
  ['CartService', '../src/modules/cart/cart.service'],
];

(async () => {
  for (const [name, path] of providers) {
    try {
      const mod = await import(path);
      const exp = mod[name];
      console.log(name, '->', typeof exp, exp ? (exp.name || 'has value') : 'undefined');
    } catch (err) {
      console.log(name, '-> import error:', err.message);
    }
  }
})();
