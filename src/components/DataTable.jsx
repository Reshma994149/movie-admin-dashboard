import { useState } from "react";

export default function DataTable() {
  const [search, setSearch] = useState("");

  const data = [
    { id: 1, user: "John", movie: "Jailer", ticket: 2 },
    { id: 2, user: "Reshma", movie: "Pushpa 2", ticket: 4 },
  ];

  return (
    <div className="bg-slate-800 p-6 text-white rounded-xl mt-6">
      <input
        className="p-2 text-black rounded"
        placeholder="Search User"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full mt-4">
        <thead>
          <tr>
            <th>User</th>
            <th>Movie</th>
            <th>Tickets</th>
          </tr>
        </thead>

        <tbody>
          {data
            .filter((item) => item.user.toLowerCase().includes(search.toLowerCase()))
            .map((row) => (
              <tr key={row.id}>
                <td>{row.user}</td>
                <td>{row.movie}</td>
                <td>{row.ticket}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
