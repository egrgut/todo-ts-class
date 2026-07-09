import {useState} from "react";
import type {TaskItem} from "../types.ts";
import Task from "./Task.tsx";

function TaskList() {
    const [tasks, setTasks] = useState<TaskItem[]>([]);
    const addTask = () => {
        const newTask:TaskItem = {
            id: Date.now(),
            text: 'New Task',
        }
        setTasks((prevTasks)=>[...prevTasks,newTask])
    };
    const removeTask=(id:number)=>{
        setTasks((prevTasks)=>prevTasks.filter((task)=>task.id!==id))
    };
    const editTask=(id:number,text:string)=>{
        setTasks((prevTasks)=>
        prevTasks.map((task)=>(task.id ===id)? {...task,text}:task))
    };
    return (
        <section className='field'>
            <button type="button" className="btn new" onClick={addTask}>Add Task</button>
            {tasks.length===0?(<p className="empty-message">No tasks found</p>):(
                tasks.map((item)=>(
                    <Task
                        key={item.id}
                        task={item}
                        updateTask={editTask}
                        deleteTask={removeTask}/>
                )
            ))}
        </section>
    )
}

export default TaskList



