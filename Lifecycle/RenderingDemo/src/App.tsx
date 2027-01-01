
import { useState, useEffect } from 'react';
import './App.css';

function App() {

    const [count, setCount] = useState(0);

    // 1. Runs after every commit
    useEffect(() => {
        console.log("Effect after every commit");
    });

    // 2. Runs after initial mount
    useEffect(() => {
        console.log("Effect after initial mount");

        return () => {
            console.log("Cleanup on unmount");
        };

    }, []);

    //3. Runs when count changes
    useEffect(() => {
        console.log("Count changed:", count);

    }, [count]);

    return (
        <>
            <div>
                <h2>Count: {count}</h2>

                <button onClick={() => setCount(count + 1)}>
                    Increment
                </button>
            </div>
        </>
    );
}

export default App;
