import React, { useState } from 'react'

const ToDoList = () => {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")

  const handleInputChange = (e) =>{
    setNewTask(e.target.value)
  }

  const addTask = () =>{
    if(newTask.trim()!==""){
      setTasks(prevtask => [...prevtask, newTask])
      setNewTask("")
    }
  }

  const deleteTask = (index) =>{
    const updatedTask = tasks.filter((_, i) => i!==index)
    setTasks(updatedTask)
  }

  const moveTaskUp = (index) =>{
    if(index > 0){
      const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index-1]] = 
    [updatedTasks[index-1], updatedTasks[index]];
    setTasks(updatedTasks);
    }
  }

  const moveTaskDown = (index) =>{
    if(index < tasks.length-1){
      const updatedTasks = [...tasks];
    [updatedTasks[index], updatedTasks[index+1]] = 
    [updatedTasks[index+1], updatedTasks[index]];
    setTasks(updatedTasks);
    }
  }


  
  return (
    <div className='flex w-full bg-blue-200 h-screen items-center justify-center'>
      <div className='flex items-center flex-col rounded'>
        <h1 className='text-3xl font-bold text-blue-950 pb-6'>TO DO LIST</h1>

        <div className='flex'>
          <input className='bg-gray-100 pr-3 pl-3 py-2 mr-2 w-80 rounded border-none' type="text" name="todo" 
          placeholder="Enter a Task"
          value={newTask}
          onChange={handleInputChange}/>
          <button onClick={addTask} 
          className='bg-blue-950 rounded pl-5 pr-5 pt-2 pb-2 cursor-pointer hover:opacity-85 active:opacity-60 text-amber-100'>Add</button>
        </div>

        <ol>
          {tasks.map((element, index) => (
            <li className=' w-100 mt-2 flex items-center justify-between gap-0.5' key={index}>
              <span className='bg-amber-100 rounded w-70 text-center pt-2 pb-2'>{element}</span>
              <button onClick={() => {deleteTask(index)}} className='w-20 bg-red-400 rounded text-center pt-2 pb-2 cursor-pointer hover:opacity-85 active:opacity-60'>Delete</button>
              <button onClick={() => {moveTaskUp(index)}} className='w-12 bg-fuchsia-400 rounded text-center pt-2 pb-2 cursor-pointer hover:opacity-85 active:opacity'>👆</button>
              <button onClick={() => {moveTaskDown(index)}} className='w-12 bg-fuchsia-400 rounded text-center pt-2 pb-2 cursor-pointer hover:opacity-85 active:opacity'>👇</button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default ToDoList