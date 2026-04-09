import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Megaphone, PlusCircle, BarChart3, User } from "lucide-react";

function Sidebar() {
  const location = useLocation();

  const navItem = (path, icon, label) => (
    <Link
      to={path}
      className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
        location.pathname === path
          ? "bg-indigo-100 text-indigo-600 font-semibold"
          : "hover:bg-gray-100 text-gray-600"
      }`}
    >
      {icon}
      {label}
    </Link>
  );

  return (
    <div className="w-64 bg-white shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-10 text-indigo-600">
        MarketAI
      </h2>
      <nav className="flex flex-col gap-4">
        {navItem("/dashboard", <LayoutDashboard size={20} />, "Dashboard")}
        {navItem("/campaigns", <Megaphone size={20} />, "Campaigns")}
        {navItem("/create-post", <PlusCircle size={20} />, "Create Post")}
        {navItem("/analytics", <BarChart3 size={20} />, "Analytics")}
        {navItem("/profile", <User size={20} />, "Profile")}
      </nav>
    </div>
  );
}

export default Sidebar;