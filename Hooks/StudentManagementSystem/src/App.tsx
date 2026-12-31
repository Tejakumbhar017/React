import StudentDashboard from './Components/StudentDashboard'
import './App.css'
import { StudentProvider } from './Context/StudentContext'
function App() {
  

  return (
    <>
        <StudentProvider>
            <h1>Transflower Student Portal</h1>
             <StudentDashboard/>
        </StudentProvider>

     
    </>
  )
}

export default App
