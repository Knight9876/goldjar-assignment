import "./TodoInput.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export default function TodoInput({ setTasks }) {
  const [text, setText] = useState("");

  const addTask = () => {
    if (!text.trim()) return;

    setTasks((prev) => [...prev, { id: Date.now(), text, completed: false }]);

    setText("");
  };

  return (
    <div className="input-wrapper">
      <input
        className="todo-input-field"
        type="text"
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="todo-add-btn" onClick={addTask}>
        <FontAwesomeIcon icon={faPlus} />
      </button>
    </div>
  );
}
