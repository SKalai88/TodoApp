import { useState } from "react";

/**
 * TodoInput - add new tasks
 */
export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <form className="todo-input" onSubmit={submit}>
      <input
        aria-label="Add new todo"
        className="input"
        placeholder="Add a task and press Enter..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="add-btn" aria-label="Add task">
        Add
      </button>
    </form>
  );
}
