import { useState } from 'react'

function Counter() {
   const [count,setCount] = useState(10);

   const decrement = () =>{
    setCount(count -1);
   }

   const increment =() =>{
    setCount(count + 1);
   }

  return (
    <>
      <div>
      <br></br>
      <h2>Counter</h2>
      <button onClick = {decrement}> - </button>
      <p> {count} </p>
      <input  type="text" value={count} />
      <br/>
      <button onClick = {increment}> + </button>      
      </div>
      
    </>
  )
}

export default Counter;
