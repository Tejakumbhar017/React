
import './App.css'

function App() {

  function ParentComponent()
  {
    const message = "Hello from Parent!";
    return (<ChildComponent text={message} />);
  }

  function ChildComponent({ text }: { text: string }) 
  {

    return (<p>{text}</p>);
  }
  

  type ButtonProps = { label: string; onClick: () => void;};

      function Button({ label, onClick }: ButtonProps) {

        return (
          <button onClick={onClick}>
            {label}
          </button>
        );
      }

    const saveData = () => { alert("Data saved");  };

  const deleteData = () => {alert("Data deleted");};
  return (
    <>

      <Button label="Save" onClick={saveData} />

      <Button label="Delete" onClick={deleteData} />

      <ParentComponent />
    </>
  )
}

export default App
