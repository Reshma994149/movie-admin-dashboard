import DashboardCards from "../components/DashboardCards";
import AnalyticsChart from "../components/AnalyticsChart";
import MovieTable from "../components/MovieTable";

export default function Dashboard() {
  return (
<div className="min-h-screen text-white p-6
bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500">


      <h1 className="text-4xl font-extrabold text-white drop-shadow">
        🎬 Movie Booking Admin Dashboard
      </h1>

      <p className="text-gray-300 mt-2">
        Monitor users, tickets, revenue and manage movies
      </p>

      <DashboardCards />
      <AnalyticsChart />
      <MovieTable />
    </div>
  );
}
