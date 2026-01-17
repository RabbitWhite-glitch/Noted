import { use, useEffect, useState } from 'react'
import './App.css'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const[tasks,settasks] = useState([]);
  const[task,settask] = useState("");
  const[editMode,seteditMode] = useState(false);
  const [update,setupdate] = useState("");
  const [editindex,seteditindex] = useState(0);

  

  const addTask = () => {
    settasks((prev)=>[...prev,task]);
    settask("");
    
  }

  const deleteTask = (neededIndex) => {
    settasks(tasks.filter((_,index)=>(index != neededIndex)));
    
  }

  const updateTask = (item) => {
    seteditMode(true);
    setupdate(item);
    seteditindex(tasks.findIndex((required)=>required === item));
  }

  const inputHandler = (e) => {
    if(editMode){
      setupdate(e.target.value);
    }
    else{
      settask(e.target.value);
    }
  }

  const saveUpdate = () => {
    settasks(tasks.map((item,index)=>(index === editindex ? update : item)));
    setupdate("");
    seteditMode(false);
  }

  const saveTask = () => {
    toast.success("Task saved");
    if(localStorage.getItem("task")){
      localStorage.removeItem("task");    
    }
    localStorage.setItem("task",JSON.stringify(tasks));
  }
  const getTask = () => {
    const loadedtasks = localStorage.getItem("task");
    settasks(JSON.parse(loadedtasks));
  }
  useEffect(()=>{
    getTask()
  },[])
  

  return (
    <div className='todo-page'>
      <ToastContainer/>
      <div className='todo-list'>
        <h1 className='heading'>Todo List</h1>
        <div className='todo-section'>
          <input type='text' className='input-tag' onChange={inputHandler} value={editMode ? update : task}  />
          {editMode ? <button className='add-task-button' onClick={saveUpdate}>Update Task</button> : 
                      <button className='add-task-button' onClick={addTask}>Add task</button> 
          }
        </div>
        
        
      </div>
      { tasks?.length > 0 ? <div className='task-section'>
          {tasks?.map((item,index)=>(
            <div className='task-list' key={index}>
              <p className='task'>{index+1}. {item}</p>
              <div>
                <button className='edit-button' onClick={()=>updateTask(item)} >Edit</button>
                <button className='delete-button' onClick={()=>deleteTask(index)}>Delete</button>
              </div>
                
              
            </div>
          ))}
        </div> : <p className='no-task-indicator'>OOPS! There's no task.</p> }
        <button className='save-button' onClick={saveTask}>Save</button>
    </div>
  )
}

export default App
