import { useState } from "react";
import { Link } from "react-router-dom";

interface NavbarProps {
  user?: string;
  items?: { label: string; href: string }[];
}

function Navbar({ user = "Sign In", items = [] }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-4 py-2 flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTbF7cGHkMnweu8pt9PKxoc1LbnqV6k3lIS-tLNpHfulPX5zS7qIWhzMv6O42abYd0BSY&usqp=CAU"
          alt="Amazon Logo"
          className="h-10 w-auto mt-3 ml-9"
        />
      </div>
        <div className="border rounded bg-white">
            <input type="text" placeholder="Search" className="w-200 py-1 px-4 text-xl text-black" />
        </div>
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-1 hover:bg-gray-700 px-3 py-2 rounded"
        >
          <span>{user ? `Hello, ${user}` : "Hello, Sign In"}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${
              dropdownOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg z-10">
            {items.length > 0 ? (
              items.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  {item.label}
                </Link>
              ))
            ) : (
              <>
                <Link
                  to="/signin"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
