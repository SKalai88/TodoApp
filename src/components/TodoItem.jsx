import { useState } from "react";

/**
 * TodoItem - single item, supports edit, toggle, delete
 * We accept provided props for react-dnd draggable usage from parent.
 */
export default function TodoItem({
  todo,
  index,
  provided, // from Draggable
  snapshot,  // from Draggable
  onToggle,
  onDelete,
  onEdit,
}) {
  const [isEditing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  function saveEdit() {
    const trimmed = text.trim();
    if (!trimmed) {
      // if empty, keep original
      setText(todo.text);
    } else {
      onEdit(todo.id, trimmed);
    }
    setEditing(false);
  }

  return (
    <div
      className={`todo-item ${snapshot?.isDragging ? "dragging" : ""}`}
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      role="listitem"
      aria-roledescription="todo item"
    >
      <div className="left">
        <input
          id={`chk-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark ${todo.text} ${todo.completed ? "incomplete" : "complete"}`}
        />
      </div>

      <div className="body">
        {!isEditing ? (
          <label
            htmlFor={`chk-${todo.id}`}
            className={`todo-text ${todo.completed ? "completed" : ""}`}
            onDoubleClick={() => {
              setEditing(true);
              setText(todo.text);
            }}
          >
            {todo.text}
          </label>
        ) : (
          <input
            className="edit-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") {
                setEditing(false);
                setText(todo.text);
              }
            }}
            autoFocus
            aria-label={`Edit ${todo.text}`}
          />
        )}
      </div>

      <div className="right">
        <button
          className="icon-btn"
          onClick={() => {
            setEditing((s) => !s);
            setText(todo.text);
          }}
          aria-label="Edit task"
          title="Edit"
        >
          ✏️
        </button>

        <button
          className="icon-btn delete"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete task"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
