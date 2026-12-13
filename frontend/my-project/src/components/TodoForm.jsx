import { useState } from "react";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import ErrorModal from "./ErrorModal";

const TodoForm = ({ getAll, todo }) => {
  const [input, setInput] = useState("");
  const [errorModal, setErrorModal] = useState(false);
  const [errorAlert, setErrorAlert] = useState("")

  function showErrorModal(message) {
    setErrorAlert(message)
    setErrorModal(true);
    setTimeout(() => {
      setErrorModal(false);
      setErrorAlert("")
    }, 2000);
  };

  function checkTodo(input, todo) {
    if (!input.trim()) {
      return true
    };

    const exist = todo.some((t) => t.title === input.trim());

    if (exist) showErrorModal("This todo already exist , please try another one !!");

    return exist; 

  };



  async function addTodo() {
    try {
      if (checkTodo(input, todo)) return;
      const res = await axios.post("/api/create", {
        title: input.trim(),
      });
      console.log(res);
      setInput("");
      getAll(); /* because , every time when we will update something in dataBase then this getall function will take all the data in response , and set in todo array by settodo(res.data.data) and that is the main thing  */

    } catch (error) {
      showErrorModal(error.response?.data?.message || "something went wrong !!")
    }
  };

  return (
    <>
      <div className="input-form  m-auto flex justify-center gap-3 mt-12">
        <input

          type="text"
          placeholder="add todo"
          className="border-[2px] rounded p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodo();
          }}
        />

        <button onClick={() => addTodo()} className="add p-2">
          <FaPlus className="text-4xl text-green-400 bg-[#EFBF04] rounded-md" />
        </button>
      </div>
      {errorModal && <ErrorModal errorAlert={errorAlert} />}
    </>
  );
};

export default TodoForm;
