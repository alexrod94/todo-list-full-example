import { useState } from "react";
import data from "./assets/data.json";

import Task from "./components/Task";

function App() {
  const [tasks, setTasks] = useState(data);

  const [title, setTitle] = useState("");

  const createTask = (e) => {
    e.preventDefault();
    setTasks([
      ...tasks,
      {
        id: tasks.length + 1,
        title: title,
        completed: false,
      },
    ]);
  };

  const completeTask = (id) => {
    let newArray = tasks.map((task) => {
      if (task.id !== id) {
        return task;
      } else {
        return {
          id: task.id,
          title: task.title,
          completed: !task.completed,
        };
      }
    });
    setTasks(newArray);
  };

  const deleteTask = (id) => {
    const newArray = tasks.filter((task) => task.id !== id);
    setTasks(newArray);
  };

  // const completeTask = (id) =>
  //   tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));

  return (
    <div>
      <h1>Todo App</h1>
      <p>Number of tasks: {tasks.length}</p>
      <form onSubmit={(e) => createTask(e)}>
        <label htmlFor="title">New Task Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add new task</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            completeTask={completeTask}
            deleteTask={deleteTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
