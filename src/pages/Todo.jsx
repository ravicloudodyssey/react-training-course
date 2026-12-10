import { useState } from "react"
import CrashComponent from "../components/CrashComponent";

export default function Todo() {

    const [task, setTask] = useState("");   // useState to update the Task  
    const [tasks, setTasks] = useState([]);


    // handle function to add task  

    const handleAddTask = () => {
        if (task.trim() === "") {
            alert("Enter Your Task . . . ")
            return;
        }

        const newTask = {
            id: Date.now(),
            text: task,
            completed: false,   // newTask Object 
        };

        console.log(newTask)

        setTasks([...tasks, newTask]);

        setTask("");
    };

    // handle function for completed Task 

    const handleCompletedTask = (id) => {
        setTasks(
            tasks.map((item) =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        );
    };

    // handle function for Delete Task 

    const handleDeleteTask = (id) => {
        setTasks(
            tasks.filter((item) => item.id !== id)
        );
    };

    // To do Task Stats Calculation 

    const totalTasks = tasks.length;                                       // length = counts the selected items
    const completedTask = tasks.filter((item) => item.completed).length;  // filter() selects item in the array based on the condition / selects the completed Task 


    const pendingTask = totalTasks - completedTask;   // calculation for the pending task 



    return (
        <div className="todo-main-container">
            <h1>To-Do-Manager</h1>
            <p>Manage all your Daily Task</p>

            <div className="todo-input">
                <input type="text"
                    placeholder="Enter Your Task"
                    value={task}                                 // e.target reffers to the element where the event happens [e.target.value = gets the current text from the input field] 
                    onChange={(e) => setTask(e.target.value)}   // input text feild for task - (e) = event object contains information about the event 
                />

                <button onClick={handleAddTask}>ADD Task</button>
            </div>

             <CrashComponent />

            {/* To do Task List  */}

            <h2>Your Task  for the Day. . . !</h2>

            <div className="task-list">
                <div className="task-head">
                    <h3>CheckBox</h3>
                    <h3>Task Name</h3>
                    <h3>Delete</h3>
                </div>
                {tasks.map((item) => (                             //Map function to list the task 
                    <div className="task-items" key={item.id}>
                        <input
                            type="checkbox"
                            checked={item.completed}
                            onChange={() => handleCompletedTask(item.id)}    //handleCompletedTask function to mark the task completed
                        />
                        <p style={{
                            textDecoration: item.completed
                                ? "line-through"
                                : "none"
                        }}>{item.text}</p>

                        <button onClick={() => handleDeleteTask(item.id)}>Delete</button>
                    </div>                                                                  //handleCompletedTask function to mark the task completed
                ))}
            </div>

            {/* To do List Stats */}

            <div className="todo-stats">
                <p>Total Task : {totalTasks}</p>
                <p>Completed Task : {completedTask}</p>
                <p>My Pending Task : {pendingTask}</p>
            </div>
        </div>
    )
}

