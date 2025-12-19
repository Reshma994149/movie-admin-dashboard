import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

export default function KanbanBoard() {
  const items = ["Payment Pending", "Confirmed", "Cancelled"];

  return (
    <DragDropContext>
      <Droppable droppableId="board">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef} className="p-6 flex gap-6">
            {items.map((item, index) => (
              <Draggable key={item} draggableId={item} index={index}>
                {(provided) => (
                  <div
                    className="bg-slate-800 text-white p-6 rounded-xl"
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    ref={provided.innerRef}
                  >
                    {item}
                  </div>
                )}
              </Draggable>
            ))}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
