import axios from "axios";
import { useState } from "react";
import Swal from 'sweetalert2';

const TaskForm = () => {
    // using here useState.
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const addTask = async () => {
        if (newTaskTitle.trim() === "") return;
        await axios.post("http://localhost:5000/tasks", { title: newTaskTitle });
        setNewTaskTitle("");
        Swal.fire({
            icon: 'success',
            title: 'Task Added',
            text: 'Your new task has been added successfully!',
            timer: 1500,
            showConfirmButton: false,
        });
    };

    return (
        <>
            <form
                onSubmit={(e) => {
                    e.preventDefault(); // Prevents page reload
                    addTask();
                }}
                className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md space-y-4"
            >
                <h2 className="text-xl font-semibold text-gray-800">Add a New Task</h2>
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        className="flex-1 border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 px-4 py-2 rounded-md text-gray-700 placeholder-gray-400 shadow-sm transition duration-200"
                        placeholder="Enter new task"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md shadow transition duration-200"
                    >
                        Add Task
                    </button>
                </div>
            </form>


        </>
    );
};

export default TaskForm;