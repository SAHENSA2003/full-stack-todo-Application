import axios from "axios";
import { useState } from "react";


const EditModal = ({ currentTask, getAll, setEditModal, setTodoToEdit, }) => {
  const [newTitle, setNewTitle] = useState(currentTask.title)

  async function editTask(id) {
    try {
      if (!newTitle.trim()) return;
      const response = await axios.put(`/api/update/${id}`, {
        title: newTitle
      });

      console.log(response);
      setNewTitle("");
      getAll();
    } catch (error) {
      console.log(error)
    }

  }

  function resetStateEdit() {
    setEditModal(false);
    setTodoToEdit(null);
  };
  function confirmEdit() {
    editTask(currentTask._id);
    resetStateEdit();
  };


  function cancelEdit() {
    resetStateEdit();
  }

  return (
    <div
      id="modal"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div className="fixed inset-0 bg-black/50" />
      <div className="relative w-full max-w-md p-6 bg-white dark:bg-gray-800 rounded-lg shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            update your task
          </h3>
          <button
            onClick={() => cancelEdit()}
            id="closeModalButton"
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <svg
              className="h-4 w-4 inline-block ml-2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              aria-hidden="true"
              data-slot="icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>

            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e)=>{if(e.key==="Enter") confirmEdit()}}
              type="url"
              id="website_url"
              className="w-full mt-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
              placeholder=""
              required=""
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              onClick={cancelEdit}
              id="cancelButton"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              id="submitUrlButton"
              onClick={confirmEdit}
              className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 dark:from-indigo-500 dark:to-violet-500 dark:hover:from-indigo-600 dark:hover:to-violet-600"
            >
              update

            </button>
          </div>
        </div>
      </div>
    </div>

  )
}

export default EditModal