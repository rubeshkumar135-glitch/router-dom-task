import { Link } from "react-router-dom";

function Navbar({ cart }) {

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">

      {/* Logo */}
      <Link to="/" className="text-xl font-bold">
        🛍 FakeStore
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-6">

        <Link to="/" className="hover:text-gray-300">
          Products
        </Link>

        <Link to="/cart" className="relative hover:text-gray-300">
          Cart

          {/* Cart Badge */}
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-4 bg-red-500 text-xs px-2 py-1 rounded-full">
              {totalItems}
            </span>
          )}
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;