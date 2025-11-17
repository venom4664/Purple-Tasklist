import React, { useState, useEffect } from "react";
import './Todolist.css'
import { RiRefreshFill, RiDeleteBack2Fill, RiAddCircleFill, RiDeleteBinFill, RiCheckDoubleLine, RiResetLeftLine, RiEdit2Fill  } from "react-icons/ri";
function Todolist() {
  const [text, settext] =useState("");
  const [items, setitems] = useState([]);
  const[editindex, seteditindex] = useState(-1);
  // const [edittext, seteditext] = useState("");
  // Calculate stats
const completedCount = items.filter(item => item.completed).length;
const remainingCount = items.length - completedCount;
const completionPercent = items.length === 0 ? 0 : Math.round((completedCount / items.length) * 100);


  const addtask=()=>{
    if(text.trim()!==""){
      if(editindex!== -1){
        const updateitems =[...items]
        updateitems[editindex]={task:text ,completed:updateitems[editindex].completed};
        setitems(updateitems);
        seteditindex(-1);
        settext("");
      }else{
        setitems([...items, {task:text, completed:false}]);
        settext("");
      }
    }}
    const startedit=(index)=>{
      settext(items[index].task);
      seteditindex(index);
     
      
    }
    const canceledit=()=>{
      settext("");
      seteditindex(-1);
    }
    const [showConfirm, setShowConfirm] = useState(false);
const [deleteIndex, setDeleteIndex] = useState(null);

    

    const tooglecomplete=(index)=>{
      const updateitems=[...items];
      updateitems[index].completed=!updateitems[index].completed;
      setitems(updateitems);
    } 
   // Load tasks first time the component mounts
useEffect(() => {
  const savedTasks = localStorage.getItem("my_tasks");
  if (savedTasks) {
    setitems(JSON.parse(savedTasks));
  }
}, []);

// Save tasks whenever items change
useEffect(() => {
  localStorage.setItem("my_tasks", JSON.stringify(items));
}, [items]);

  return (
    <div>
    <div className="list-container">
        <h1>Task</h1>
        <div className="input-section">
        <input type="text" value={text} onChange={(e)=>settext(e.target.value)} placeholder="Enter New Task here"className="input-field" />
         <div className="button-group"> 
     
     {editindex!==-1 ? (
      <>
    <button className="edit-button" onClick={addtask}><RiRefreshFill /></button>
    <button className="cancel-button" onClick={canceledit}><RiDeleteBack2Fill /></button>
    </>
      ):(
        <>
<button className="add-button" onClick={addtask}><RiAddCircleFill /></button> 
    
</>
      )}
    </div>
    </div>
   
  <ul className="task-list">
    <p className="task-stats">
  Completed: <span className='completedCount'>{completedCount}</span> - Remaining: <span className='remain'>{remainingCount}</span> - Completion: <span className='percent'>{completionPercent}%</span>
</p>
    <h1>Task List</h1>
{items.length === 0 && (
  <p className="empty-msg">No tasks added yet...</p>
)}

    {items.map((items, index)=>(
      <li key={index} className={items.completed ? "completed-task" : ""}>
        {items.task}
        <div className="task-buttons">
          <button className="edit-button" onClick={()=>startedit(index)}><RiEdit2Fill /></button>
           <button className="delete-button" onClick={() => {
  setShowConfirm(true);
  setDeleteIndex(index);
}}>
  <RiDeleteBinFill />
</button>

            <button className="complete-button" onClick={()=>tooglecomplete(index)}>
               {items.completed ? <RiResetLeftLine />:<RiCheckDoubleLine /> }</button>
        </div>
      </li>
    ))}
  </ul>  
 
     </div>
     {showConfirm && (
  <div className="confirm-overlay">
    <div className="confirm-box">
      <p>Are you sure you want to delete this task?</p>
      <div className="confirm-buttons">
        <button
          className="yes-button"
          onClick={() => {
            setitems(items.filter((_, i) => i !== deleteIndex));
            setShowConfirm(false);
          }}
        >
          Yes
        </button>
        <button
          className="no-button"
          onClick={() => setShowConfirm(false)}
        >
          No
        </button>
      </div>
    </div>
  </div>
)}

     </div>
  );
}

export default Todolist;