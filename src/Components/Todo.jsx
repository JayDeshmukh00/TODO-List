import { useState } from "react";
import "./Todo.css";
import { v4 as uuidv4 } from "uuid";

export default function Todo() {
  const [todos, setTodos] = useState([
    { task: "sample task", id: uuidv4(), isDone: false }
  ]);
  const [newTodo, setNewTodo] = useState("");

  
  const totalTasks = todos.length;
  const completedTasks = todos.filter(todo => todo.isDone).length;

  function updateTodo(e) {
    setNewTodo(e.target.value);
  }

  function addTodo() {
    if (newTodo.trim() === "") return;

    setTodos(prev => [
      ...prev,
      { task: newTodo, id: uuidv4(), isDone: false }
    ]);
    setNewTodo("");
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }

  function toggleDone(id) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  }

  function markAllDone() {
    setTodos(prev =>
      prev.map(todo => ({ ...todo, isDone: true }))
    );
  }

  function clearAll() {
    setTodos([]);
  }

  return (
    <div className="todo-container">
      <input
        type="text"
        placeholder="Add task"
        value={newTodo}
        onChange={updateTodo}
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
      />
      &nbsp;
      <button onClick={addTodo}>Add Task</button>

      <h2>Total Tasks: {totalTasks}</h2>
      <h3>Completed Tasks: {completedTasks}</h3>

      <h1>Todo List</h1>
<div className="todo-list">
    <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.isDone ? "line-through" : "none"
              }}
            >
              {todo.task}
            </span>
            &nbsp;&nbsp;
            <button onClick={() => toggleDone(todo.id)}>
              {todo.isDone ? "Undo" : "Done"}
            </button>
            &nbsp;
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
</div>
      

      <br />
      <button onClick={markAllDone}>Mark All Done</button>
      &nbsp;
      <button onClick={clearAll}>Clear All</button>
    </div>
  );
}
