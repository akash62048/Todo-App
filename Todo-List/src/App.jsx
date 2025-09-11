import { useState } from 'react'
import './App.css'
function App() {
  let[todos, setTodos] = useState(["Sample todo"])
  

  return (
    <>
      <input type="text"  placeholder='Add a task'/>
      <br />
      <button>Add</button>
      <br /><br /><br />
      <hr />
      <h3>Task todo</h3>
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
