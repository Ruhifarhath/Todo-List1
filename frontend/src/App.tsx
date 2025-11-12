import { useState, useEffect } from "react";
import type { Todo } from "./types/todo";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load todos from backend on mount
  useEffect(() => {
    fetch("http://localhost:4000/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.error("Error fetching todos:", err));
  }, []);

  // Add a new todo
  const addTodo = async (text: string) => {
    try {
      const res = await fetch("http://localhost:4000/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, isCompleted: false }),
      });
      const newTodo = await res.json();
      setTodos([...todos, newTodo]);
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // Toggle completion
  const toggleTodo = async (id: string) => {
    try {
      const todoToToggle = todos.find((t) => t.id === id);
      if (!todoToToggle) return;

      const res = await fetch(`http://localhost:4000/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted: !todoToToggle.isCompleted }),
      });
      const updatedTodo = await res.json();
      setTodos(
        todos.map((t) => (t.id === id ? updatedTodo : t))
      );
    } catch (err) {
      console.error("Error toggling todo:", err);
    }
  };

  // Delete todo
  const deleteTodo = async (id: string) => {
    try {
      await fetch(`http://localhost:4000/api/todos/${id}`, {
        method: "DELETE",
      });
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">My Todo List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
