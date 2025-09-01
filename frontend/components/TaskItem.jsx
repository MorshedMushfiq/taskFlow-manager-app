import axios from 'axios';
import React from 'react';
import { useState } from 'react';
import Swal from 'sweetalert2';

const TaskItem = () => {
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        const res = await axios.get("http://localhost:5000/tasks");
        setTasks(res.data);

    };
    fetchTasks();


    const deleteTask = async (id) => {
        await axios.delete(`http://localhost:5000/tasks/${id}`);
        Swal.fire({
            icon: 'warning',
            title: 'Task Deleted',
            text: 'The task was removed.',
            timer: 1500,
            showConfirmButton: false,
        });


    };

    const markComplete = async (id) => {
        await axios.patch(`http://localhost:5000/tasks/${id}`);
        Swal.fire({
            icon: 'success',
            title: 'Task Completed',
            text: 'Nice job completing the task!',
            timer: 1500,
            showConfirmButton: false,
        });


    };

    return (
        <>
            <div className="w-full max-w-md">
                <ul className="transition-all duration-300 transform-3d">
                    <p className='text-xl font-bold py-3'>Recent Tasks</p>
                    {tasks.map((task) => (
                        <li
                            key={task._id}
                            className="bg-white p-4 px-7 mb-2 shadow-md rounded flex justify-between items-center"
                        >
                            {/* Task Title */}
                            <span
                                className={`${task.status === 'completed'
                                    ? 'line-through text-gray-500'
                                    : ''
                                    } flex-grow`}
                            >
                                {task.title}
                            </span>

                            {/* Buttons */}
                            <div className="flex gap-2 ms-4">
                                <button
                                    onClick={() => markComplete(task._id)}
                                    className="text-green-500 hover:cursor-pointer"
                                >
                                    Mark as Complete
                                </button>
                                <button
                                    onClick={() => deleteTask(task._id)}
                                    className="text-red-600 hover:underline hover:cursor-pointer"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>


            </div>
        </>
    );
};

export default TaskItem;