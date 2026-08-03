import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [inputValue, setInputValue] = useState("");
  const deleteTodo = (id) => {
    setTodos(Todos.filter((todo) => todo.id !== id));
  };
  const [Todos, setTodos] = useState([
    { id: 1, text: "Workout", completed: false },
    { id: 2, text: "2l of water", completed: false },
    { id: 3, text: "Study", completed: false },
  ]);
  const toggleComplete = (id) => {
    setTodos(
      Todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  return (
    <div className="px-6 py-3 bg-white-200">
     
     <h1 className="flex justify-center ">To-Do List</h1>
      <div className=" p-10 flex justify-center gap-10 ">
         
              <input placeholder="Add a task"
        className="w-150 border rounded p-3"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        className="border bg-green-100 rounded px-2 w-20"
        onClick={() => {
          const newTodo = { id: Date.now(), text: inputValue };
          setTodos([...Todos, newTodo]);
          setInputValue("");
        }}
      >
        Add
      </button>
</div>
<div className="flex justify-center py-10">


      <ul className="flex flex-col gap-5">
        {Todos.map((todo) => (
          <li className="flex border w-100 p-5" key={todo.id}>
            <input className="w-1/6"
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <span className="w-1/2"
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button
              className="bg-red-200 rounded border p-1 w-1/3"
              onClick={(e) => {
                e.stopPropagation();
                deleteTodo(todo.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
export default App;
