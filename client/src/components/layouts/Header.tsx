import { Link } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import { CgProfile } from "react-icons/cg";
import { useState } from "react";
import { useAppSelector } from "../../hooks";

const Header = () => {
  const [isLogin, setIsLogin] = useState(false);
  const cartItems: unknown = useAppSelector((state) => state.cart.items);
  const totalCount = (cartItems as { quantity: number }[]).reduce((acc, item) => acc + item.quantity, 0);
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold text-indigo-600 cursor-pointer">
          ShopX
        </div>

        {/* Menu */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-indigo-600">
            Home
          </Link>
          <Link to="/shop" className="hover:text-indigo-600">
            Shop
          </Link>
          <Link to="/categories" className="hover:text-indigo-600">
            Categories
          </Link>
          <Link to="/contact" className="hover:text-indigo-600">
            Contact
          </Link>
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search..."
            className="hidden md:block px-3 py-1 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <div className="flex items-center space-x-3 text-gray-600">
            {isLogin ? (
              <span className="cursor-pointer hover:text-indigo-600 flex items-center gap-1">
                <CgProfile /> Vishnue
              </span>
            ) : (
              <Link to="/login">
                Login
              </Link>
            )}
            <span className="cursor-pointer hover:text-indigo-600 relative">
              <TiShoppingCart />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                {totalCount}
              </span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
