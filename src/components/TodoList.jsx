import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import TodoItem from "./TodoItem";

/**
 * TodoList - displays list, handles drag & drop reordering
 *
 * props:
 * - todos: array
 * - onToggle, onDelete, onEdit, onReorder
 */
export default function TodoList({ todos, onToggle, onDelete, onEdit, onReorder }) {
  function handleDragEnd(result) {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.index === source.index) return;
    onReorder(source.index, destination.index);
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="todo-list">
        {(provided) => (
          <div
            className="todo-list"
            ref={provided.innerRef}
            {...provided.droppableProps}
            role="list"
            aria-label="Tasks list"
          >
            {todos.map((t, i) => (
              <Draggable draggableId={String(t.id)} index={i} key={t.id}>
                {(prov, snapshot) => (
                  <TodoItem
                    todo={t}
                    index={i}
                    provided={prov}
                    snapshot={snapshot}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                )}
              </Draggable>
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
