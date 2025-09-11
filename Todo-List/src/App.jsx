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
    return [...preTodos , {task:newTodo , id:uuidv4(), isDone:false}]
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
  let markAsDone = (id) =>{
    setTodos((preValue) => 
      preValue.map((todo) =>{
        if(todo.id == id){
          return { 
           ...todo,
           isDone:true,
          
          //  task: todo.task.toUpperCase()
          
        };
      }else{
          return todo;
        }
      })
    );
    }; 
   
  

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
             <span style={todo.isDone ?{textDecorationLine: "line-through"}  : {}}>{todo.task} </span>
             &nbsp;  &nbsp;  &nbsp;
             <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              <button onClick={() => markAsDone(todo.id)}>Mark as done</button>
            </li>

          ))
        }
      </ul>
    </>
  )
}

export default App
