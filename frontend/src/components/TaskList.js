import React,{useEffect,useState} from "react"

function TaskList({setTasks}){

const [tasks,setLocalTasks] = useState([])

useEffect(()=>{
fetchTasks()
},[])

const fetchTasks = async ()=>{

const res = await fetch("http://127.0.0.1:5000/tasks")

const data = await res.json()

setLocalTasks(data)
setTasks(data)

}

const toggleTask = async(id)=>{

await fetch(`http://127.0.0.1:5000/tasks/${id}`,{
method:"PUT"
})

fetchTasks()

}

const deleteTask = async(id)=>{

await fetch(`http://127.0.0.1:5000/tasks/${id}`,{
method:"DELETE"
})

fetchTasks()

}

return(

<div>

{tasks.map(task=>(

<div className="task" key={task.id}>

<span className={task.completed ? "complete" : ""}>
{task.title}
</span>

<div className="buttons">

<button onClick={()=>toggleTask(task.id)}>✓</button>

<button onClick={()=>deleteTask(task.id)}>✕</button>

</div>

</div>

))}

</div>

)

}

export default TaskList