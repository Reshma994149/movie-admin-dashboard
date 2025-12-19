import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function CalendarPage() {
  const [value, setValue] = useState(new Date());

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-blue-200 via-blue-300 to-purple-300">

      <h1 className="text-4xl font-extrabold text-indigo-900 drop-shadow">
        📅 Movie Booking Calendar
      </h1>

      <p className="text-gray-700 mt-2 mb-6">
        View schedule across the whole year
      </p>

      <div className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl">

        <Calendar
          onChange={setValue}
          value={value}
          view="year"
          maxDetail="year"
          minDetail="year"
          className="rounded-xl shadow-lg p-4"
        />

      </div>
    </div>
  );
}
