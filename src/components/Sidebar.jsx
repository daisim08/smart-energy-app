import { Link, useLocation } from "react-router-dom";
import { Home, Settings, BarChart2, Leaf, Zap, Gauge, Wallet } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "Devices", path: "/devices", icon: <Zap size={18} /> },
    { name: "Meter Readings", path: "/meter", icon: <Gauge size={18} /> },
    { name: "Dashboard", path: "/dashboard", icon: <BarChart2 size={18} /> },
    { name: "Subsidy", path: "/subsidy", icon: <Wallet size={18} /> },
    { name: "Eco Mode", path: "/ecomode", icon: <Leaf size={18} /> },
    { name: "Carbon Calculator", path: "/carbon-calculator", icon: <Leaf size={18} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={18} /> },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-52 bg-green-600 text-white shadow-lg p-4 pt-20 z-40">
      <ul className="space-y-3">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-green-700 transition ${
                location.pathname === item.path ? "bg-green-800" : ""
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
