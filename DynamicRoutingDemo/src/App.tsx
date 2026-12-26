import { Routes, Route, Link } from "react-router-dom";
import Profile from "./Components/Profile";
function Home() {
  return <h2 style = {{color : 'Green'}}>Home Page </h2>;
}

function About() {
  return <h2 style = {{color : 'Green'}}>About Page</h2>;
}

function Contact() {
  return <h2 style = {{color : 'Green'}}>Contact Page</h2>;
}

function App() {
  return (
    <>
      <nav>
        <Link to="/" style ={{color : "blue"}}>Home</Link> |
        <Link to="/about" style ={{color : "blue"}}>About</Link> |
        <Link to="/contact" style ={{color : "blue"}}>Contact</Link> |
        <Link to="/profile/tejaswini" style ={{color : "blue"}}>Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile/:username" element={<Profile />} />

      </Routes>
    </>
  );
}

export default App;