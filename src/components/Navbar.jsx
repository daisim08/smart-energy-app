import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Devices", path: "/devices" },
    { name: "Meter Readings", path: "/meter" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Subsidy", path: "/subsidy" },
    { name: "Eco Mode", path: "/ecomode" },
    { name: "Carbon Calculator", path: "/carbon-calculator" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <>
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-green-600 text-white shadow-md z-50">
        <div className="flex justify-between items-center px-6 py-3">
          <h1 className="text-xl font-bold">Smart Energy Usage Simulator⚡</h1>
          <ul className="flex flex-wrap gap-4 text-sm">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`hover:underline ${
                    location.pathname === item.path
                      ? "font-bold text-yellow-200"
                      : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Add top space so content isn’t hidden */}
      <div className="pt-20"></div>
    </>
  );
};

export default Navbar;
