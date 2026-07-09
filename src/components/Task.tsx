import type {TaskProps} from "../types.ts";
import {useRef, useState} from "react";

function Task({task, updateTask, deleteTask}: TaskProps) {
    const [isEdit, setIsEdit] = useState(false);
    //useRef
    const newText = useRef<HTMLTextAreaElement | null>(null);
    const edit = () => {
        setIsEdit(true);
    }
    const remove = () => {
        deleteTask(task.id);
    }
    const save = () => {
        const value = newText.current?.value.trim() ?? "";
        if (!value) {
            return;
        }
        updateTask(task.id, value);
        setIsEdit(false);
    }
    if (isEdit) {
        return (
            <div className="box">
                <textarea defaultValue={task.text} ref={newText}/>
                <button type="button" onClick={save} className='btn success'>
                    Save
                </button>
            </div>
        )}
    return (
        <div className="box">
            <p className="task-text">{task.text}</p>
            <div className="actions">
                <button type="button" onClick={edit} className="btn light">
                    Edit
                </button>
                <button type="button" onClick={remove} className="btn red">
                    Remove
                </button>
            </div>
        </div>
    );
}

export default Task