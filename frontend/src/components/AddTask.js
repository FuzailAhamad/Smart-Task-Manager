import React, { useState } from "react";

function AddTask(){

const [title,setTitle] = useState("")

const addTask = async ()=>{

if(!title) return

await fetch("http://127.0.0.1:5000/tasks",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({title})

})

setTitle("")
window.location.reload()

}

return(

<div className="add-task">

<input
value={title}
onChange={(e)=>setTitle(e.target.value)}
placeholder="Add a new task..."
/>

<button onClick={addTask}>
Add
</button>

</div>

)

}

export default AddTask