import React, {useState} from 'react';



function To_do(){
    
    const[tasks, setTasks] = useState([]);
    const[newTask, setNewTask] = useState("");

    
    function handleinputChange(event){
        setNewTask(event.target.value);
    }

    function addTask(){
        
        if(newTask.trim()!==""){
        setTasks(tasks => [...tasks, newTask]);
        setNewTask("");
        }
    }

    function deleteTask(index){
        const updatedTasks = tasks.filter((element, i) => i!==index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index){
        if(index>0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index-1]] = [updatedTasks[index-1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index){
        if(index<tasks.length-1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index+1]] = [updatedTasks[index+1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function handleKeyDown(event){
        if(event.key == "Enter"){
            addTask();
        }
    }



    
    return(
    <div className="to-do-list">
        <h1>To-Do-List</h1>

        <div>
            <input type="text" placeholder="Enter new Task..." value={newTask} onChange={handleinputChange} onKeyDown={handleKeyDown}/>
            <button className="add-button" onClick={addTask}>ADD</button>

        </div>


        <ol>
            {tasks.map((task, index)=> 
            <li key={index}>

                <span className="text">{task}
                <button className="delete-button" onClick={()=>deleteTask(index)}>Delete</button>
                <button className="move-button" onClick={()=>moveTaskUp(index)}>up</button>
                <button className="move-button" onClick={()=>moveTaskDown(index)}>down</button>
            </span>
            </li>
            )}
        </ol>



    </div>
    
 );
}

export default To_do