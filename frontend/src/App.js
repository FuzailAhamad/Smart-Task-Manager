import "./App.css"
import AddTask from "./components/AddTask"
import TaskList from "./components/TaskList"
import {useState} from "react"

function App(){

const [tasks,setTasks] = useState([])

return(

<div className="container">

<h1>⚡ Smart Task Manager</h1>

<div className="counter">

<span>Total Tasks: {tasks.length}</span>

<span>
Completed: {tasks.filter(t=>t.completed).length}
</span>

</div>

<AddTask/>

<TaskList setTasks={setTasks}/>

</div>

)

}

export default App