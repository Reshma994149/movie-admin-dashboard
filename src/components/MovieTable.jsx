import { useState } from "react";

export default function MovieTable() {
  const [search, setSearch] = useState("");

const movies = [
  { name: "Avatar 2", genre: "Sci-Fi", rating: "9.1", tickets: 3200 },
  { name: "KGF 2", genre: "Action", rating: "9.0", tickets: 4100 },
  { name: "Pushpa 2", genre: "Action", rating: "9.3", tickets: 4800 },
  { name: "Animal", genre: "Drama", rating: "8.9", tickets: 3900 },
  { name: "Leo", genre: "Action", rating: "8.4", tickets: 3100 },
  { name: "Jawan", genre: "Action", rating: "9.2", tickets: 5000 },
  { name: "Sita Ramam", genre: "Romance", rating: "9.4", tickets: 2500 },
  { name: "Salaar", genre: "Action", rating: "9.1", tickets: 4200 },
  { name: "RRR", genre: "Action", rating: "9.5", tickets: 6000 },
  { name: "Pathaan", genre: "Action", rating: "8.8", tickets: 3600 },
  { name: "Dunki", genre: "Drama", rating: "8.6", tickets: 2800 },
];


  return (
    <div className="mt-8 bg-white/80 backdrop-blur-xl border border-white/40 p-8 rounded-2xl shadow-2xl">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-indigo-900">
          🎥 Movie List
        </h2>

        <input
          className="px-4 py-2 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Search movie..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-300">
        <table className="w-full text-white border border-white/20 rounded-xl overflow-hidden">
  <thead className="bg-white/20">
    <tr>
      <th className="p-3 text-left">Movie</th>
      <th className="p-3 text-left">Genre</th>
      <th className="p-3 text-left">Rating</th>
      <th className="p-3 text-left">Tickets Sold</th>
    </tr>
  </thead>

  <tbody>
    {movies.map((m, i) => (
      <tr key={i} className="border-b border-white/10 hover:bg-white/10">
        <td className="p-3">{m.name}</td>
        <td className="p-3">{m.genre}</td>
        <td className="p-3">{m.rating}</td>
        <td className="p-3">{m.tickets}</td>
      </tr>
    ))}
  </tbody>
</table>

      </div>
    </div>
  );
}
