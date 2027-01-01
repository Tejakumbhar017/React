import { useState } from 'react'
import StudentDashboard from './Components/StudentDashboard'
import './App.css'

function App() {
  const [visible, setVisible] = useState(true);

  return (
    <>
        <div>

            <button onClick={() => setVisible(prev => !prev)}>
                Show / Hide Dashboard
            </button>

            {visible && <StudentDashboard />}

        </div>
    </>
  )
}

export default App
