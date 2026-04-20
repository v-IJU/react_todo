import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!task.trim()) return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  return (
    <div className="app">
      <div className="layout">

        {/* LEFT PANEL */}
        <div className="left">
          <h2>Add Task</h2>

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTodo}>Add Todo</button>
        </div>

        {/* RIGHT PANEL */}
        <div className="right">
          <h2>Todo List</h2>

          {todos.length === 0 ? (
            <p className="empty">No tasks added</p>
          ) : (
            <ul>
              {todos.map((todo, index) => (
                <li key={index} className={todo.completed ? "done" : ""}>
                  <span onClick={() => toggleComplete(index)}>
                    {todo.text}
                  </span>

                  <div>
                    <button onClick={() => toggleComplete(index)}>✔</button>
                    <button onClick={() => deleteTodo(index)}>✕</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;