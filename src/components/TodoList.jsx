import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onToggleComplete, onDelete, onShowModal }) {
  return (
    <ul className="list-group">
      {tasks.map((task, index) => (
        <TodoItem
          key={index}
          task={task}
          index={index}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onShowModal={onShowModal}
        />
      ))}
    </ul>
  );
}
