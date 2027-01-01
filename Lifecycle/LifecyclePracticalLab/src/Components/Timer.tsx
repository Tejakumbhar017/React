import { useEffect, useState } from "react";

function Timer() {

    const [seconds, setSeconds] = useState(0);
    const[running,setRunning] =useState(false);
    useEffect(() => {
        if (!running) return;
        
        const timerId = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => {
            clearInterval(timerId);
            console.log("Timer stopped");
        };

    }, [running]);

    return (
      <div>
            <h2>Elapsed: {seconds} seconds</h2>

            <button onClick={() => setRunning(true)}>
                Start
            </button>

            <button onClick={() => setRunning(false)}>
                Stop
            </button>

            <button onClick={() => setSeconds(0)}>
                Reset
            </button>
        </div>
    );
}

export default Timer;