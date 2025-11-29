import React, {useState} from 'react'


function ToDoList() {

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
        setNewTask(event.target.value);

    }

function addTask() {
    setTasks( t =>[...t, newTask]);
    setNewTask("");
}

function deleteTask(index){

}

function moveTaskUp(index){

}

function moveTaskDown(index){
    
}
    return(
        <div className="to-do-list">
            <h1>To-Do-List</h1>

            <div>
                <input type="text" placeholder="Enter a task..." value={newTask} onChange={handleInputChange}></input>
                <button className="add-btn" onClick={addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((task, index) =>
                    <li key={index}>
                        <span className='text'>{task}</span>
                        <button className='delete-btn' onClick={() =>deleteTask(index)}>Delete</button>
                        <button className='move-btn-up' onClick={() =>moveTaskUp(index)}>Up</button>
                        <button className='move-btn-down' onClick={() =>moveTaskDown(index)}>Down</button>
                    </li>
                
                )}
            </ol>
        </div>
    )
}

export default ToDoList