import { Bar } from "react-chartjs-2";

export default function Analytics() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu"],
    datasets: [
      {
        label: "Tickets",
        data: [120, 190, 300, 250],
        backgroundColor: "rgba(59,130,246,0.6)",
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-xl">
      <Bar data={data} />
    </div>
  );
}
