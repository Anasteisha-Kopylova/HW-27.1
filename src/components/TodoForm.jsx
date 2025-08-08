import React, { useState } from "react";

export default function TodoForm({ onAddTask }) {
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onAddTask(inputValue.trim());
    setInputValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex mb-3">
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
  );
}
