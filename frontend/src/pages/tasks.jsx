function Tasks() {
  return (
    <div>
      <h1>Tasks Page</h1>

      <h3>My Tasks</h3>

      <ul>
        <li>Complete Login Page</li>
        <li>Create Projects Page</li>
        <li>Create Tasks Page</li>
        <li>Test React Application</li>
      </ul>
    </div>
  );
}

export default Tasks;
import { useEffect, useState } from "react";
import API from "../components/formschema/api";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [filter, setFilter] = useState("All");

    const [formdata, setFormdata] = useState({
        title: "",
        description: "",
        category: "College",
        priority: "Medium",
        dueDate: "",
        status: "Pending"
    });

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // Get all tasks
    const fetchTasks = async () => {
        try {

            const response = await API.get(
                "/api/tasks",
                { headers }
            );

            setTasks(response.data.data);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to load tasks"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    };

    // Add or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editingId) {

                await API.put(
                    `/api/tasks/${editingId}`,
                    formdata,
                    { headers }
                );

            } else {

                await API.post(
                    "/api/tasks",
                    formdata,
                    { headers }
                );
            }

            setFormdata({
                title: "",
                description: "",
                category: "College",
                priority: "Medium",
                dueDate: "",
                status: "Pending"
            });

            setEditingId(null);
            setError("");

            await fetchTasks();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    // Edit task
    const editTask = (task) => {

        setEditingId(task._id);

        setFormdata({
            title: task.title,
            description: task.description,
            category: task.category,
            priority: task.priority,
            dueDate: task.dueDate
                ? task.dueDate.slice(0, 10)
                : "",
            status: task.status
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Update status
    const updateStatus = async (task, status) => {

        try {

            await API.patch(
                `/api/tasks/${task._id}/status`,
                { status },
                { headers }
            );

            await fetchTasks();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to update status"
            );
        }
    };

    // Delete task
    const deleteTask = async (id) => {

        if (!window.confirm("Do you want to delete this task?")) {
            return;
        }

        try {

            await API.delete(
                `/api/tasks/${id}`,
                { headers }
            );

            await fetchTasks();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to delete task"
            );
        }
    };

    // Cancel editing
    const cancelEdit = () => {

        setEditingId(null);

        setFormdata({
            title: "",
            description: "",
            category: "College",
            priority: "Medium",
            dueDate: "",
            status: "Pending"
        });
    };

    // Task counts
    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    // Filter tasks
    const filteredTasks = filter === "All"
        ? tasks
        : tasks.filter(task => task.status === filter);

    if (loading) {
        return <div className="p-6">Loading tasks...</div>;
    }

    return (

        <div className="min-h-screen bg-gray-100 p-5 md:p-8">

            <div className="max-w-6xl mx-auto">

                {/* Heading */}

                <h1 className="text-3xl font-bold mb-2">
                    My Tasks
                </h1>

                <p className="text-gray-600 mb-6">
                    Organize your work and manage your daily activities.
                </p>

                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded mb-5">
                        {error}
                    </div>
                )}

                {/* Task Statistics */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                    <div className="bg-white p-5 rounded-lg shadow">
                        <p className="text-gray-500">Total Tasks</p>
                        <h2 className="text-2xl font-bold">
                            {tasks.length}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-lg shadow">
                        <p className="text-gray-500">Pending</p>
                        <h2 className="text-2xl font-bold text-orange-500">
                            {pending}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-lg shadow">
                        <p className="text-gray-500">In Progress</p>
                        <h2 className="text-2xl font-bold text-blue-600">
                            {inProgress}
                        </h2>
                    </div>

                    <div className="bg-white p-5 rounded-lg shadow">
                        <p className="text-gray-500">Completed</p>
                        <h2 className="text-2xl font-bold text-green-600">
                            {completed}
                        </h2>
                    </div>

                </div>

                {/* Add Task Form */}

                <div className="bg-white p-6 rounded-lg shadow mb-8">

                    <h2 className="text-xl font-bold mb-5">
                        {editingId ? "Edit Task" : "Add New Task"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                name="title"
                                placeholder="Task Title"
                                value={formdata.title}
                                onChange={handleChange}
                                className="border p-3 rounded"
                                required
                            />

                            <select
                                name="category"
                                value={formdata.category}
                                onChange={handleChange}
                                className="border p-3 rounded"
                            >
                                <option value="College">College</option>
                                <option value="Personal">Personal</option>
                                <option value="Work">Work</option>
                                <option value="Other">Other</option>
                            </select>

                            <select
                                name="priority"
                                value={formdata.priority}
                                onChange={handleChange}
                                className="border p-3 rounded"
                            >
                                <option value="Low">Low Priority</option>
                                <option value="Medium">Medium Priority</option>
                                <option value="High">High Priority</option>
                            </select>

                            <input
                                type="date"
                                name="dueDate"
                                value={formdata.dueDate}
                                onChange={handleChange}
                                className="border p-3 rounded"
                            />

                            {editingId && (
                                <select
                                    name="status"
                                    value={formdata.status}
                                    onChange={handleChange}
                                    className="border p-3 rounded"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            )}

                            <textarea
                                name="description"
                                placeholder="Task Description"
                                value={formdata.description}
                                onChange={handleChange}
                                className="border p-3 rounded md:col-span-2"
                                rows="3"
                                required
                            />

                        </div>

                        <div className="flex gap-3 mt-5">

                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
                            >
                                {editingId ? "Update Task" : "Add Task"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="bg-gray-500 text-white px-5 py-2 rounded"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>

                </div>

                {/* Task List */}

                <div className="flex flex-wrap justify-between items-center gap-3 mb-5">

                    <h2 className="text-xl font-bold">
                        My Task List
                    </h2>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border p-2 rounded bg-white"
                    >
                        <option value="All">All Tasks</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                </div>

                {filteredTasks.length === 0 ? (

                    <div className="bg-white p-8 rounded-lg shadow text-center text-gray-500">
                        No tasks found. Add your first task!
                    </div>

                ) : (

                    <div className="space-y-4">

                        {filteredTasks.map((task) => (

                            <div
                                key={task._id}
                                className="bg-white p-5 rounded-lg shadow"
                            >

                                <div className="flex flex-col md:flex-row justify-between gap-4">

                                    <div className="flex-1">

                                        <h3 className={`text-lg font-bold ${
                                            task.status === "Completed"
                                                ? "line-through text-gray-400"
                                                : ""
                                        }`}>
                                            {task.title}
                                        </h3>

                                        <p className="text-gray-600 mt-1">
                                            {task.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mt-3">

                                            <span className="bg-gray-100 px-3 py-1 rounded text-sm">
                                                {task.category}
                                            </span>

                                            <span className={`px-3 py-1 rounded text-sm ${
                                                task.priority === "High"
                                                    ? "bg-red-100 text-red-700"
                                                    : task.priority === "Medium"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-green-100 text-green-700"
                                            }`}>
                                                {task.priority} Priority
                                            </span>

                                            <span className={`px-3 py-1 rounded text-sm ${
                                                task.status === "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : task.status === "In Progress"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-orange-100 text-orange-700"
                                            }`}>
                                                {task.status}
                                            </span>

                                        </div>

                                        <p className="text-sm text-gray-500 mt-3">
                                            Due Date: {
                                                task.dueDate
                                                    ? new Date(task.dueDate).toLocaleDateString()
                                                    : "Not set"
                                            }
                                        </p>

                                    </div>

                                    {/* Action Buttons */}

                                    <div className="flex flex-wrap gap-2 items-start">

                                        <select
                                            value={task.status}
                                            onChange={(e) => updateStatus(task, e.target.value)}
                                            className="border rounded p-2 text-sm"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Completed">Completed</option>
                                        </select>

                                        <button
                                            onClick={() => editTask(task)}
                                            className="bg-yellow-500 text-white px-3 py-2 rounded"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteTask(task._id)}
                                            className="bg-red-600 text-white px-3 py-2 rounded"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Tasks;
