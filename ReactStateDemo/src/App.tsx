import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(15)

  return (
    <>
      <div>
        <h2 style={{color:"greenyellow"}}>Count :{count}</h2>
        <button onClick={()=> setCount(count + 1)}>Increment</button>
        <button onClick={()=> setCount(count - 1)}>decrement</button>

      </div>
    </>
  )
}

export default App
