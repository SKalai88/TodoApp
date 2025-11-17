import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import useLocalStorage from "./hooks/useLocalStorage";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useLocalStorage("todo_app_v1", []);
  const [filter, setFilter] = useState("all"); // NEW

  const addTodo = (text) => {
    setTodos([{ id: uuidv4(), text, completed: false }, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const editTodo = (id, text) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text } : t));
  };

  const reorder = (from, to) => {
    const copy = [...todos];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    setTodos(copy);
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  // REAL FILTER LOGIC
  const filteredTodos = todos.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="app-page">
      <div className="container">
        <h1 className="app-title">Advanced To-Do</h1>

        <TodoInput onAdd={addTodo} />

        {/* Controls */}
        <div className="controls">
          <span className="count">
            {todos.filter(t => !t.completed).length} items left
          </span>

          <div className="filter-buttons">
            <button 
              className={filter === "all" ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter("all")}
            >
              All
            </button>

            <button 
              className={filter === "active" ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter("active")}
            >
              Active
            </button>

            <button 
              className={filter === "completed" ? "filter-btn active" : "filter-btn"}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>

          <button className="ghost" onClick={clearCompleted}>
            Clear Completed
          </button>
        </div>

        {/* FILTERED TODO LIST */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          onReorder={reorder}
        />
      </div>
    </div>
  );
}
