var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
            const mod = await Promise.resolve(`${path}`).then(s => __importStar(require(s)));
            const exp = mod[name];
            console.log(name, '->', typeof exp, exp ? (exp.name || 'has value') : 'undefined');
        }
        catch (err) {
            console.log(name, '-> import error:', err.message);
        }
    }
})();
//# sourceMappingURL=checkProviders.js.map