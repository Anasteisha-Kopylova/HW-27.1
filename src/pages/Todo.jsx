import React, { useState, useEffect } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import TodoModal from "../components/TodoModal";

export default function Todo() {
  const STORAGE_KEY = "my_todo_list";

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [modalTask, setModalTask] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text) {
    setTasks([...tasks, { text, completed: false }]);
  }

  function toggleComplete(index) {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  }

  function deleteTask(index) {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  }

  return (
    <div className="container my-4">
      <h1 className="mb-4">ToDoList</h1>
      <TodoForm onAddTask={addTask} />
      <TodoList
        tasks={tasks}
        onToggleComplete={toggleComplete}
        onDelete={deleteTask}
        onShowModal={setModalTask}
      />
      <TodoModal task={modalTask} onClose={() => setModalTask(null)} />
    </div>
  );
}
