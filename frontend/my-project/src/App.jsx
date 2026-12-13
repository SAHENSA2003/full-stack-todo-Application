import axios from 'axios';
import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";


const App = () => {
  const [todo,setTodo] = useState([])

  async function getAll() {
    const res = await axios.get("/api/getAll");
    console.log(res.data);
    setTodo(res.data.data)
  }

useEffect(() => {
  getAll();
}, []);

  return (
    <>
       <h1 className="text-6xl text-blue-500 text-center mt-5">Todo App.</h1>
      <TodoForm getAll={getAll} todo={todo}/>
      <TodoList todo={todo} getAll={getAll}/>
    </>
  );
};

export default App;
