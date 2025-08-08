import React from "react";

export default function TodoModal({ task, onClose }) {
  if (!task) return null;

  return (
    <>
      <div className="modal-backdrop show" onClick={onClose}></div>

      <div
        className="modal show d-block"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Завдання</h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">{task}</div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Закрити
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
