import { useState } from "react";
import "/src/css/toDo.css";

export default function ToDo() {
  const [toDoList, setToDoList] = useState([]);
  const [task, setTask] = useState("");

  const addTask = (event) => {
    event.preventDefault();

    if (task.trim() === "") return;
    setToDoList([...toDoList, { taskName: task, completed: false }]);
    setTask("");
  };

  return (
    <div className="todo-container">
      <form onSubmit={addTask}>
        <label>Add TO DO</label>
        <br />

        <input
          type="text"
          id="add-to-do"
          value={task}
          onChange={(event) => setTask(event.target.value)}
          placeholder="Enter a task"
        />

        <br />

        <button type="submit">Add Task</button>
      </form>

      <ul>
        {toDoList.map((item, index) => (
          <li key={index} className={item.completed ? "completed" : ""}>
            <span className="task-name">{item.taskName}</span>
            <button
              onClick={() => {
                setToDoList((prevList) =>
                  prevList.filter((_, i) => i !== index),
                );
              }}
            >
              Remove
            </button>
            <button
              onClick={() => {
                setToDoList((prevList) =>
                  prevList.map((item, i) =>
                    i === index
                      ? { ...item, completed: !item.completed }
                      : item,
                  ),
                );
              }}
            >
              {item.completed ? "ReOpen" : "Finish"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
