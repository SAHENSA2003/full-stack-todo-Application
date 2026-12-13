import axios from "axios";
import { useState } from "react";
import { RiDeleteBin5Line } from "react-icons/ri";
import { SlNote } from "react-icons/sl";
import DeleteModal from "./DeleteModal";
import EditModal from "./EditModal";

const TodoList = ({ todo, getAll }) => {

  const [delModal, setDelModal] = useState(false);
  const [todoToDel, setTodoToDel] = useState(null);

  const [editModal, setEditModal] = useState(false);
  const [todoToEdit, setTodoToEdit] = useState(null);


  function resetStateDel() {
    setDelModal(false);
    setTodoToDel(null);
  };


  function handelDel(item) {
    setTodoToDel(item);
    setDelModal(true);
  };

  function handelEdit(item) {
    setTodoToEdit(item);
    setEditModal(true);
  };



  function cancelDel() {
    resetStateDel();
  };

  function confirmDel() {
    delTodo(todoToDel._id);
    resetStateDel()
  };

  async function delTodo(id) {
    try {
      const res = await axios.delete(`/api/delete/${id}`);
      console.log(res);
      getAll();
    } catch (error) {
      console.error(error);
    }
  };

  async function getTodo(id) {
    try {
      const res = await axios.get(`/api/getById/${id}`);
      return res
    } catch (error) {
      console.log(error);
    }
  };



  return (
    <>
      <div className="todoList w-80 bg-gray-200 m-auto mt-5 p-5 rounded-md max-h-96 overflow-y-auto element flex flex-col-reverse">
        <div>

          {todo?.map((t) => {
            return (
              <div key={t._id}
                className="w-full bg-rose-300 mb-2 flex justify-between rounded p-2"

              >
                <div
                  className="content w-[70%] element overflow-scroll"
                >
                  {t.title}
                </div>
                <div className="buttons w-[25%] flex justify-around ">
                  <button
                    className="editBtn cursor-pointer"
                    onClick={() => handelEdit(t)}
                  >
                    <SlNote />
                  </button>
                  <button
                    className=" delBtn cursor-pointer"
                    onClick={() => handelDel(t)}
                  >
                    <RiDeleteBin5Line />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {delModal && <DeleteModal cancelDel={cancelDel} confirmDel={confirmDel} delContent={todoToDel.title} />}
      {editModal && <EditModal currentTask={todoToEdit} getAll={getAll} setEditModal={setEditModal} setTodoToEdit={setTodoToEdit} focus={focus} />}
    </>
  );
};

export default TodoList;
