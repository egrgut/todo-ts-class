import type {TaskProps} from "../types.ts";
import{Component, createRef} from 'react';

type TaskState={
    isEdit:boolean,
}

class TaskClass extends Component <TaskProps,TaskState>{
    state:TaskState={
        isEdit:false
    }
        edit = () => {
            this.setState({isEdit:true});
        }
        remove = () => {
            this.props.deleteTask(this.props.task.id);
        }
        save = () => {
            const value = this.newText.current?.value.trim() ?? "";
            if (!value) {
                return;
            }
            this.props.updateTask(this.props.task.id, value);
            this.setState({isEdit:false});
        }

    newText = createRef<HTMLTextAreaElement>();
    render() {
        const {isEdit} = this.state;
        const {task} = this.props;
        if (isEdit) {
            return (
                <div className="box">
                    <textarea defaultValue={task.text} ref={this.newText}/>
                    <button type="button" onClick={this.save} className='btn success'>
                        Save
                    </button>
                </div>
            )
    }
        return (
            <div className="box">
                <p className="task-text">{task.text}</p>
                <div className="actions">
                    <button type="button" onClick={this.edit} className="btn light">
                        Edit
                    </button>
                    <button type="button" onClick={this.remove} className="btn red">
                        Remove
                    </button>
                </div>
            </div>
        );
    }
}

export default TaskClass;
