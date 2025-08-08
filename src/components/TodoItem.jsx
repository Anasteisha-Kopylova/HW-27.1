import React from "react";

export default function TodoItem({ task, index, onToggleComplete, onDelete, onShowModal }) {
  return (
    <li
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
          onChange={() => onToggleComplete(index)}
        />
        <span style={{ cursor: "pointer" }} onClick={() => onShowModal(task.text)}>
          {task.text}
        </span>
      </div>
      <button className="btn btn-danger btn-sm ms-2" onClick={() => onDelete(index)}>
        Видалити
      </button>
    </li>
  );
}
