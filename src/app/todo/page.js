"use client";
import { useState } from "react";
import { styles } from "./styles";

export default function Page() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInputValue("");
  };

  const handleRemove = (idToRemove) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== idToRemove));
    if (editingId === idToRemove) {
      setIsEditing(false);
    }
  };

  const handleToggleDone = (idToToggle) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === idToToggle ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleStartEdit = (task) => {
    setIsEditing(true);
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const handleSaveEdit = (idToSave) => {
    if (editingText.trim() === "") return;
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === idToSave ? { ...task, text: editingText } : task
      )
    );
    setIsEditing(false);
    setEditingText("");
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingText("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Task Tracker</h1>

        {/* Input Form */}
        <form onSubmit={handleAdd} style={styles.form}>
          <input
            style={styles.input}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task..."
          />
          <button type="submit" style={styles.primaryBtn}>
            Add
          </button>
        </form>

        <hr style={styles.divider} />

        <h2 style={styles.subtitle}>History</h2>

        {tasks.length === 0 ? (
          <p style={styles.emptyText}>No tasks yet.</p>
        ) : (
          <ul style={styles.list}>
            {tasks.map((task) => (
              <li key={task.id} style={styles.listItem}>
                {isEditing && editingId === task.id ? (
                  <div style={styles.editRow}>
                    <input
                      style={styles.editInput}
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      autoFocus
                    />
                    <div style={styles.actionGroup}>
                      <button
                        style={styles.saveBtn}
                        onClick={() => handleSaveEdit(task.id)}
                      >
                        Save
                      </button>
                      <button
                        style={styles.cancelBtn}
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span
                      style={{
                        ...styles.taskText,
                        ...(task.completed ? styles.completedText : {}),
                      }}
                    >
                      {task.text}
                    </span>

                    <div style={styles.actionGroup}>
                      <button
                        style={task.completed ? styles.undoBtn : styles.doneBtn}
                        onClick={() => handleToggleDone(task.id)}
                      >
                        {task.completed ? "Undo" : "Done"}
                      </button>
                      <button
                        style={styles.editBtn}
                        onClick={() => handleStartEdit(task)}
                      >
                        Edit
                      </button>
                      <button
                        style={styles.dangerBtn}
                        onClick={() => handleRemove(task.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}