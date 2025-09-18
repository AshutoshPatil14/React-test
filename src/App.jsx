import { useState } from "react";
import "./App.css";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [todo, setTodo] = useState([]);

  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input) {
      toast.error("Enter to-do");
    } else {
      setTodo([...todo, input]);
      toast.success("Item added");
      localStorage.setItem("todo", JSON.stringify([...todo, input]));
      setInput("");
    }
  };
  return (
    <>
      <fieldset>
        <legend>To-Do</legend>
        <legend></legend>

        <form onSubmit={handleSubmit}>
          <input type="text" value={input} onChange={handleChange} />
          <button>Add</button>
        </form>

        <select name="filter" id="filter">
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="uncompleted">Incomplete</option>
        </select>
        {localStorage.getItem("todo")
          ? JSON.parse(localStorage.getItem("todo")).map((item, index) => (
              <ul>
                <li key={index}>
                  <input type="checkbox" />
                  {`${index + 1}. ${item}`}
                  <button
                    onClick={() => {
                      const newTodo = [...todo];
                      newTodo.splice(index, 1);
                      setTodo(newTodo);
                      localStorage.setItem("todo", JSON.stringify(newTodo));
                      toast("Item removed");
                    }}
                  >
                    Delete
                  </button>
                </li>
              </ul>
            ))
          : null}
      </fieldset>
      <Toaster />
    </>
  );
}

export default App;
