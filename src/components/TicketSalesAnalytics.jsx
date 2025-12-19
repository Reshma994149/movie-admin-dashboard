import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { month: "Jan", tickets: 1200, revenue: 300000 },
  { month: "Feb", tickets: 1400, revenue: 340000 },
  { month: "Mar", tickets: 1800, revenue: 410000 },
  { month: "Apr", tickets: 2200, revenue: 510000 },
  { month: "May", tickets: 2500, revenue: 580000 },
  { month: "Jun", tickets: 2700, revenue: 620000 },
  { month: "Jul", tickets: 3000, revenue: 700000 },
  { month: "Aug", tickets: 2800, revenue: 660000 },
  { month: "Sep", tickets: 2600, revenue: 610000 },
  { month: "Oct", tickets: 3200, revenue: 740000 },
  { month: "Nov", tickets: 3400, revenue: 780000 },
  { month: "Dec", tickets: 4000, revenue: 900000 },
];

const TicketSalesAnalytics = () => {
  return (
    <div className="w-full p-6 rounded-2xl shadow-xl backdrop-blur-md
    bg-gradient-to-br from-slate-900/90 via-sky-900/80 to-indigo-900/90
    border border-white/20">

      <h2 className="text-2xl font-bold text-white mb-4 tracking-wider">
        🎟 Ticket Sales Analytics — 12 Months
      </h2>

      <div className="w-full h-[350px] bg-white/10 rounded-xl p-4 border border-white/20">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" />
            <XAxis dataKey="month" stroke="#e5e7eb" />
            <YAxis stroke="#e5e7eb" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="tickets" stroke="#f83855ff" strokeWidth={3} />
            <Line type="monotone" dataKey="revenue" stroke="#072ff7ff" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TicketSalesAnalytics;
