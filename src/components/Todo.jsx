import React, { useState, useEffect } from "react";

export default function Todo() {
  const STORAGE_KEY = "my_todo_list";

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [inputValue, setInputValue] = useState("");
  const [modalTask, setModalTask] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTasks([...tasks, { text: inputValue.trim(), completed: false }]);
    setInputValue("");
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

      <form onSubmit={addTask} className="d-flex mb-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          required
          className="form-control"
          placeholder="Введи завдання..."
        />
        <button type="submit" className="btn btn-primary ms-2">
          Додати
        </button>
      </form>

      <ul className="list-group">
        {tasks.map((task, index) => (
          <li
            key={index}
            className={
              "list-group-item d-flex justify-content-between align-items-center " +
              (task.completed ? "list-group-item-success" : "")
            }
          >
            <div className="d-flex align-items-center">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={task.completed}
                onChange={() => toggleComplete(index)}
              />
              <span
                style={{ cursor: "pointer" }}
                onClick={() => setModalTask(task.text)}
              >
                {task.text}
              </span>
            </div>
            <button
              className="btn btn-danger btn-sm ms-2"
              onClick={() => deleteTask(index)}
            >
              Видалити
            </button>
          </li>
        ))}
      </ul>

      {modalTask && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          onClick={() => setModalTask(null)}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Завдання</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setModalTask(null)}
                />
              </div>
              <div className="modal-body">{modalTask}</div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalTask(null)}
                >
                  Закрити
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
