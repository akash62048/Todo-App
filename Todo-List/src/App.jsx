import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import './App.css'
function App() {
  let[todos, setTodos] = useState([]);
  let[newTodo , setNewTodo] = useState("");

  let addNewTask= () =>{
   // console.log("Add new task");
   if (newTodo.trim() === "") return; // Prevent adding empty tasks
   
   setTodos((preTodos) => {
    return [...preTodos , {task:newTodo , id:uuidv4()}]
    });
   setNewTodo("");
  };

  let updateTodoValue = (event) =>{
   // console.log(event.target.value);
    setNewTodo(event.target.value);
    
  }
  let deleteTodo = (id) =>{
    //console.log(id)
   setTodos((preValue) => todos.filter((preValue) => preValue.id != id));
 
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
            <li
             key={todo.id}>
             <span>{todo.task} </span>
             &nbsp;  &nbsp;  &nbsp;
             <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </li>

          ))
        }
      </ul>
    </>
  )
}

export default App
