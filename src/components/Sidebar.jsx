import { Link } from "react-router-dom";
import { Film, Calendar, Users, ClipboardList, LayoutDashboard } from "lucide-react";

const Sidebar = () => {
  const menu = [
    { title: "Dashboard", icon: <LayoutDashboard />, path: "/" },
    { title: "Users", icon: <Users />, path: "/users" },
    { title: "Tickets", icon: <ClipboardList />, path: "/tickets" },
    { title: "Calendar", icon: <Calendar />, path: "/calendar" },
    { title: "Kanban", icon: <Film />, path: "/kanban" },
  ];

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-blue-900 to-indigo-700 text-white p-6 shadow-xl">
      <h1 className="text-2xl font-bold mb-6">Movie Admin</h1>

      {menu.map((item) => (
        <Link to={item.path} key={item.title}>
          <div
            className="flex items-center gap-3 p-3 mb-2
            hover:bg-white/20 rounded-lg cursor-pointer
            transition-all duration-300 hover:scale-105"
          >
            {item.icon}
            <span>{item.title}</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;
