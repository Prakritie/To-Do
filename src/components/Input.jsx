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

  // Edit todo
  const handleEdit = (todo) => {
    setInputText(todo.text);
    setEditId(todo.id);
  };

  // Delete todo
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter todo"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button onClick={handleAdd}>{editId !== null ? "Update" : "+"}</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span>{todo.text}</span>
            <div className="actions">
              <button onClick={() => handleEdit(todo)}>Edit</button>
              <button onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Input;
