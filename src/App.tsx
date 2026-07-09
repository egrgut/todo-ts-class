import './App.css'
import TaskList from "./components/TaskList.tsx";
import TaskListClass from "./components/TaskListClass.tsx";

function App() {

    return (
        <main className="page">
            <h1>ToDo</h1>
            <p>Functional  component</p>
            <TaskList/>
            <p>Class component</p>
            <TaskListClass/>
        </main>
    )
}

export default App
