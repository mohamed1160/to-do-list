import { useRef, useState } from "react";
import { MdOutlineCloseFullscreen } from "react-icons/md";
export default function App() {
    ///! tasks state
    const [tasks, setTasks] = useState([]);
    ///# handle modal closing
    const [isModalOpen, setIsModalOpen] = useState(false);
    ///# update state
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [updateName, setUpdateName] = useState('');
    const [updateDescription, setUpdateDescription] = useState('');
    const [updateDate, setUpdateDate] = useState('');
    
    ///! refs
    const handleTaskName = useRef();
    const handleTaskDescription = useRef();
    const handleTaskDate = useRef();
    ///! handle submit
    function handleSubmit(e) {
        e.preventDefault();
        ///! new task object
        let newTask = {
            name: handleTaskName.current.value,
            description: handleTaskDescription.current.value,
            date: handleTaskDate.current.value
        }
        ///! update tasks state (add the new task)
        let taskCopy = [...tasks]
        taskCopy.push(newTask)
        setTasks(taskCopy)
    }
    ///! handle delete
    const handleDelete = (selectedIndex) => {
        let newTask = [...tasks];
        newTask.splice(selectedIndex, 1);
        setTasks(newTask);
    }
    ///! handle Reset Tasks
    const resetTasks = () => {
        let reset = [];
        setTasks(reset);
    };
    ///! handle Update
    const handleUpdate = (index) => {
        setSelectedIndex(index);
        setUpdateName(tasks[index].name);
        setUpdateDescription(tasks[index].description);
        setUpdateDate(tasks[index].date);
        setIsModalOpen(!isModalOpen);
    }

    ///! handle submit update
    function handleSubmitUpdate(e) {
        e.preventDefault();

        let updatedTask = {
            name: updateName,
            description: updateDescription,
            date: updateDate
        }
        let tasksCopy = [...tasks];
        tasksCopy[selectedIndex] = updatedTask;
        setTasks(tasksCopy);
        setIsModalOpen(false);
    }


    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-2 sm:p-4 md:p-6 lg:p-8">
            <form onSubmit={(e) => handleSubmit(e)} className="bg-blue-100 p-4 rounded-lg shadow-md w-full max-w-md mb-6 sm:p-6 md:p-8 lg:p-10">
                <h2 className="text-2xl font-semibold mb-6 text-center text-blue-900">Add Todo Task</h2>
                <div className="mb-4">
                    <label htmlFor="taskName" className="block text-blue-900 font-medium mb-2">
                        Task Name
                    </label>
                    <input
                        ref={handleTaskName}
                        type="text"
                        id="taskName"
                        name="taskName"
                        placeholder="Enter task name"
                        className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-xs sm:text-sm md:text-base lg:text-lg"
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="description" className="block text-blue-900 font-medium mb-2">
                        Description
                    </label>
                    <textarea
                        ref={handleTaskDescription}
                        id="description"
                        name="description"
                        placeholder="Enter task description"
                        rows="4"
                        className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none text-xs sm:text-sm md:text-base lg:text-lg"></textarea>
                </div>
                <div className="mb-6">
                    <label htmlFor="date" className="block text-blue-900 font-medium mb-2">
                        Date
                    </label>
                    <input
                        ref={handleTaskDate}
                        type="date"
                        id="date"
                        name="date"
                        className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-xs sm:text-sm md:text-base lg:text-lg"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full cursor-pointer bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors text-xs sm:text-sm md:text-base lg:text-lg">
                    Add Task
                </button>
            </form>
            <button
                onClick={() => {
                    resetTasks();
                }}
                className="px-4 my-2 cursor-pointer bg-red-600 text-white font-semibold py-2 rounded-md hover:bg-red-700 transition-colors text-xs sm:text-sm md:text-base lg:text-lg">
                Delete All Tasks
            </button>
            <div className="w-full max-w-full overflow-x-auto">
                <table className="w-full min-w-full bg-white rounded-lg shadow-md text-xs sm:text-sm md:text-base lg:text-lg">
                    <thead>
                        <tr className="bg-blue-200 text-blue-900">
                            <th className="py-2 px-2 sm:px-4 border border-blue-300 text-center">ID</th>
                            <th className="py-2 px-2 sm:px-4 border border-blue-300">Task Name</th>
                            <th className="py-2 px-2 sm:px-4 border border-blue-300">Description</th>
                            <th className="py-2 px-2 sm:px-4 border border-blue-300">Date</th>
                            <th className="py-2 px-1 border border-blue-300">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task, index) => (
                            <tr className="bg-blue-50" key={index}>
                                <td className="py-2 px-2 sm:px-4 border border-blue-300 text-blue-700 text-center">{index + 1}</td>
                                <td className="py-2 px-2 sm:px-4 border border-blue-300 text-blue-700 break-words max-w-[100px]">{task.name}</td>
                                <td className=" py-2 px-2 sm:px-4 border border-blue-300 text-blue-700 break-words max-w-[150px]">{task.description}</td>
                                <td className="py-2 px-2 sm:px-4 border border-blue-300 text-blue-700">{task.date}</td>
                                <td className="py-2 px-2 sm:px-4 border border-blue-300 text-blue-700 ">
                                    <div className="w-full h-full flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-center">
                                        <button
                                            onClick={() => {
                                                handleUpdate(index);
                                            }}
                                            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded-md transition-colors text-xs sm:text-sm md:text-base lg:text-lg w-full sm:w-auto sm:h-full text-center">
                                            Update
                                        </button>

                                        <button
                                            onClick={() => {
                                                handleDelete(index);
                                            }}
                                            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-3 rounded-md transition-colors text-xs sm:text-sm md:text-base lg:text-lg w-full sm:w-auto sm:h-full text-center">
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* ///! modal for update task */}
            <div className={`modal fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 ${isModalOpen ? "block" : "hidden"}`}>
                <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg shadow-md w-full max-w-md mx-4 relative">
                    <div
                        className="close-icon absolute top-2 right-4 text-gray-500 cursor-pointer hover:text-white hover:bg-red-500 rounded-full w-6 h-6 flex items-center justify-center transition-all"
                        onClick={() => setIsModalOpen(!isModalOpen)}>
                        <MdOutlineCloseFullscreen className="w-4 h-4" />
                    </div>
                    <h2 className="text-2xl font-semibold mb-6 text-center text-blue-900">Update Todo Task</h2>
                    <form action="" onSubmit={(e) => handleSubmitUpdate(e)}>
                        <div className="mb-4">
                            <label htmlFor="taskName" className="block text-blue-900 font-medium mb-2">
                                Task Name
                            </label>
                            <input
                                type="text"
                                id="taskName"
                                name="taskName"
                                placeholder="Enter task name"
                                value={updateName}
                                onChange={(e) => setUpdateName(e.target.value)}
                                className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-xs sm:text-sm md:text-base lg:text-lg"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="description" className="block text-blue-900 font-medium mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                placeholder="Enter task description"
                                value={updateDescription}
                                onChange={(e) => setUpdateDescription(e.target.value)}
                                className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-xs sm:text-sm md:text-base lg:text-lg"></textarea>
                        </div>
                        <div className="mb-6">
                            <label htmlFor="date" className="block text-blue-900 font-medium mb-2">
                                Date
                            </label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={updateDate}
                                onChange={(e) => setUpdateDate(e.target.value)}
                                className="w-full px-3 py-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-xs sm:text-sm md:text-base lg:text-lg"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full cursor-pointer bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors text-xs sm:text-sm md:text-base lg:text-lg">
                            Update Task
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
