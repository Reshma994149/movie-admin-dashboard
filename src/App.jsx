import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import CalendarPage from "./pages/CalendarPage";
import Kanban from "./pages/Kanban";

export default function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />

        <div className="w-full">
          <Topbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/kanban" element={<Kanban />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
