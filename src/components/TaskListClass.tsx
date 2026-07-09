import {Component} from 'react';
import Task from "./TaskClass.tsx";
import type {TaskItem} from "../types.ts";

type TaskListState = {
    tasks: TaskItem[];
};

class TaskListClass extends Component <object,TaskListState>{
    state:TaskListState = {
        tasks:[]
    };
    addTask = () => {
        const newTask:TaskItem = {
            id: Date.now(),
            text: 'New Task',
        }
            this.setState((prevTasks)=>({tasks:[...prevTasks.tasks,newTask]
    }));
        }
    removeTask=(id:number)=>{
        this.setState((prevTasks)=>({
            tasks:prevTasks.tasks.filter((task)=>task.id!==id)
        }));
    };
    editTask=(id:number,text:string)=>{
        this.setState((prevTasks)=>({
            tasks: prevTasks.tasks.map((task)=>(task.id ===id)? {...task,text}:task)
    }));
    };

    render() {
        return (
            <section className='field'>
                <button type="button" className="btn new" onClick={this.addTask}>Add Task</button>
                {this.state.tasks.length===0?(<p className="empty-message">No tasks found</p>):(
                    this.state.tasks.map((item)=>(
                            <Task
                                key={item.id}
                                task={item}
                                updateTask={this.editTask}
                                deleteTask={this.removeTask}/>
                        )
                    ))}
            </section>
        );
    }
}

export default TaskListClass;