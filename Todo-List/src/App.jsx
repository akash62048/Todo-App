import { useState } from 'react'
import './App.css'
function App() {
  let[todos, setTodos] = useState([]);
  let[newTodo , setNewTodo] = useState("");

  let addNewTask= () =>{
   // console.log("Add new task");
   setTodos([...todos , newTodo]);
   setNewTodo("");
  };

  let updateTodoValue = (event) =>{
   // console.log(event.target.value);
    setNewTodo(event.target.value);
    
  }
  

  return (
    <>
      <input type="text"  placeholder="Add a task"  value= {newTodo} onChange={updateTodoValue} />
      <br />
      <button onClick={addNewTask}>Add Task</button>
      <br /><br /><br />
      <hr />
      <h3>Task Todo</h3>
      <ul>
        {
          todos.map((todo) => (
            <li>{todo}</li>

          ))
        }
      </ul>
    </>
  )
}

export default App
