
import './App.css'
import CounterParentComponent from './Components/Counter';

function App() {

    // Parent component
    function ParentComponent() {

        const handleClick = () => {
            alert("Button clicked!");};

        return (<Button onClick={handleClick} />);
    }

    // Define the expected props
    type ButtonProps = {onClick: () => void;};

    // Child component
    function Button({ onClick }: ButtonProps) {

        return (
            <button onClick={onClick}>
                Click Me
            </button>
            
        );
    }

    return (
        <>
            <h2>Callback Props Example</h2>

            <ParentComponent />
            <CounterParentComponent />
        </>
    );
}

export default App;
