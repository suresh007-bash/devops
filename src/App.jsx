import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <div>
        <h1>TASK MANAGER</h1>
        <h3>enter the task name</h3>
       <input type="text"></input>
       <button onClick={() => setCount((count) => count + 1)}>
          create
        </button>
        
        <button onClick={() => setCount((count) => count )}>
          update
        </button>
        
         <button onClick={() => setCount((count) => count - 1)}>
          delete
        </button>


        <h2>number of task added</h2>

        <lu id="listelement">
          <li>to study well</li>
          <li></li>
          <li>to finish todays skilrack dc/dt</li>
        </lu>
  
      </div>
     
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          number of task added to the task manager {count}
        </button>

      </div>
      
    </>
  )
}

export default App