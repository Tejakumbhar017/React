import type { ReactNode } from "react";
import './App.css'

function App() {

  type WrapperProps = {
    children: ReactNode;
  };

  function Wrapper({ children }: WrapperProps) {
    return (
        <div className="wrapper">
            {children}
        </div>
    );
  }
  

  return (
    <>
        <Wrapper>
            <h1>Welcome to Transflower</h1>
            <p>Learn, Apply and Deploy.</p>
        </Wrapper>
    </>
  )
}

export default App
