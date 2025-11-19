import { useState } from "react";
import "./TodoItem.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faCheck,
  faRotateLeft,
  faPen,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

export default function TodoItem({ task, setTasks }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const toggleComplete = () => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = () => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  const saveEdit = () => {
    if (!editText.trim()) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, text: editText } : t))
    );
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${task.completed ? "completed" : ""}`}>
      {isEditing ? (
        <input
          className="todo-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span onClick={toggleComplete} style={{ cursor: "pointer" }}>
          {task.text}
        </span>
      )}

      <div className="actions">
        {/* Toggle complete */}
        {!isEditing && (
          <button
            className={`toggle-btn ${task.completed ? "undo" : "complete"}`}
            onClick={toggleComplete}
          >
            <FontAwesomeIcon icon={task.completed ? faRotateLeft : faCheck} />
          </button>
        )}

        {/* Edit button */}
        {!isEditing && (
          <button className="edit" onClick={() => setIsEditing(true)}>
            <FontAwesomeIcon icon={faPen} />
          </button>
        )}

        {/* Save button */}
        {isEditing && (
          <button className="save" onClick={saveEdit}>
            <FontAwesomeIcon icon={faCheck} />
          </button>
        )}

        {/* Cancel button */}
        {isEditing && (
          <button className="cancel" onClick={() => setIsEditing(false)}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        )}

        {/* Delete */}
        {!isEditing && (
          <button className="delete" onClick={deleteTask}>
            <FontAwesomeIcon icon={faTrash} />
          </button>
        )}
      </div>
    </div>
  );
}
