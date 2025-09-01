import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);

  };
  fetchTasks();

  // using here useEffect.
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>

      <div className="bg-blue-200 bg-gradient-to-tb flex flex-col justify-center items-center p-4 pt-8 pb-6">
        <h1 className="text-3xl font-bold mb-4">TaskFlow Manager</h1>
        {/* here is taskForm component */}
          <TaskForm/>

        {/* if there is no task add */}
        {tasks.length === 0 ? (
          <p className="text-gray-500 mt-5">No tasks available. Add a new task!</p>
        ) :
        // if there is a task added
        // taskItem Component
          <TaskItem />
        }
      </div>

    </>
  );
}

export default App;
