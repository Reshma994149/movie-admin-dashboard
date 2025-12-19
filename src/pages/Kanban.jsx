import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useState } from "react";

export default function Kanban() {
  const [tasks, setTasks] = useState({
    pending: ["Booking 1", "Booking 2"],
    confirmed: ["Booking 3"],
  });

  return (
    <div className="grid grid-cols-2 gap-4">
      {Object.entries(tasks).map(([key, list]) => (
        <div key={key} className="bg-gray-200 p-4 rounded">
          <h2 className="font-bold">{key}</h2>
          {list.map((t, i) => (
            <div key={i} className="bg-white p-2 mt-2 rounded">
              {t}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
