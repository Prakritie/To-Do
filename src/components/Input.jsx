import React, { useState } from "react";
import "../styles/Input.css";

const Input = () => {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!inputText.trim()) return;

    if (editId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: inputText } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([...todos, { id: Date.now(), text: inputText }]);
    }

    setInputText("");
  };

  const handleEdit = (todo) => {
    setInputText(todo.text);
    setEditId(todo.id);
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h1 className="title">Todo List</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter your task..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleAdd}
            disabled={!inputText.trim()}
            className={editId !== null ? "update-btn" : "add-btn"}
          >
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>

        {todos.length === 0 ? (
          <p className="empty-state">No tasks yet. Add one..</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span>{todo.text}</span>
                <div className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Input;