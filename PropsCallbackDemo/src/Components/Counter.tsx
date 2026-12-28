import { useState } from "react";

function CounterParentComponent() {

  const [count, setCount] = useState(25);

  const increment = () => { setCount(count + 1); };

  return (
    <>
      <h2>Parent Count: {count}</h2>

      <CounterChildComponent onIncrement={increment} />
    </>
  );
}

type ChildProps = { onIncrement: () => void; };

function CounterChildComponent({ onIncrement }: ChildProps) {

  return (
    <button onClick={onIncrement}>
      Increment Parent Count
    </button>
  );
}
export default  CounterParentComponent;