import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  const [todos, setTodos] = useState(["test", "test2", "test3"]);
  const inputRef = useRef();
  
  const handleClick = () => {
    const text = inputRef.current.value.trim();
    if (!text) {
  toast.error("Please enter a todo");     
  return; 
}
setTodos([...todos, text]);
inputRef.current.value = "";
toast.info("Todo added successfully!");     
};

const handleDelete = (indexToRemove) => {

   setTodos((item_R) => item_R.filter((item, i) => i !== indexToRemove));
   toast.info("Todo deleted");
 };

 
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6">
        <h3 className="text-2xl font-semibold mb-4 text-center">Todo App</h3>
        
        <div className="flex mb-4 gap-2">
          <input
            type="text"
            ref={inputRef}
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter a todo"
          />
          <button
            onClick={handleClick}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>

        <ul className="list-disc list-inside space-y-2 list-none">
          {todos.map((item, index) => (
            <li key={index} className="text-gray-700  " style={{"display":"flex","justifyContent":"space-between"}}>
              <p className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded mb-2 shadow-sm">{item}</p>
             <button onClick={handleDelete.bind(this, index)} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">Delet</button>
            
            </li>
          ))}
        </ul>
      </div>
      <ToastContainer position="top-right" autoClose={5000} theme="dark" />
    </div>
  );
}

export default App;
