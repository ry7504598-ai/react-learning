import React, { useState } from "react";

const App = () => {
  const [note, setNote] = useState("");
  const [newNote, setNewNote] = useState("");
  const [Task, setTask] = useState([]);

  const sumbitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...Task];
    copyTask.push({ note, newNote });
    setTask(copyTask);
    console.log(copyTask);
    setNote("");
    setNewNote("");
  };
  const deleteNote = (idx)=>{
  const copyTask = [...Task];
  copyTask.splice(idx ,1);
  setTask(copyTask);
  }

  return (
    <div className="h-screen bg-black text-white p-16">
      <form
        onSubmit={(e) => {
          sumbitHandler(e);
          console.log(e.target);
        }}
        className="flex items-start justify-between "
      >
        <div className="flex w-1/2 items-start flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 w-full font-medium py-2 border-2 rounded outline-none "
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
            }}
          />

          <textarea
            type=""
            placeholder="Write Details"
            className="px-5 w-full h-32 flex items-start font-medium flex-row  py-2 border-2 rounded outline-none "
            value={newNote}
            onChange={(e) => {
              setNewNote(e.target.value);
            }}
          />
          <button className="bg-white  text-black outline-none px-5 py-5 w-full rounded">
            Add Note
          </button>
        </div>
      </form>
      <div className="lg:w-1/2 bg-gray-900 p-10">
        <h1 className="text-xl font-bold">My Notes</h1>
        <div className="flex flex-wrap gap-5 mt-5 h-[90%] overflow-auto">
          {Task.map(function (elem, idx) {
            return <div key={idx} className="h-30 w-40 rounded-xl text-black p-4 bg-white">
              <h1 className="leading-tight text-xl font-bold">{elem.note}</h1>
              <p className="mt-2 leading-tight font-medium text-gray-500">{elem.newNote}</p>
              <div onClick={(idx)=>{
                deleteNote(idx);
                
              }} className="w-full cursor-pointer active:scale-90 bg-red-500 py-1  text-center rounded-2xl font-bold text-white ">Delete</div>
            </div>;
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
