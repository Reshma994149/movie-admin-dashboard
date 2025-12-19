import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { month: "Jan", tickets: 400 },
  { month: "Feb", tickets: 700 },
  { month: "Mar", tickets: 900 },
];

export default function AnalyticsChart() {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 mt-8 rounded-2xl text-white">

      <h2 className="mb-4 text-xl font-bold">Ticket Sales</h2>

      <LineChart width={600} height={300} data={data}>
        <Line type="monotone" dataKey="tickets" stroke="cyan" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  );
}
