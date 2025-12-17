import React from 'react'

type Props={
  getTodo:string,
  setTodo: React.Dispatch<React.SetStateAction<string>>,
  handleSubmit:(e:React.FormEvent)=>void
}

const TodoInput = ({getTodo,setTodo,handleSubmit}:Props) => {
     
  return (
  <form onSubmit={handleSubmit} className="flex items-center -gap-1 mt-5 w-full">
  <input
    type="text"
    placeholder="Enter task..."
    value={getTodo}
    onChange={(e) => setTodo(e.target.value)}
    className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
  />

  <button
    type="submit"
    className=" px-2 py-3.5 rounded-r-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
  >
    Add Task
  </button>
</form>

  )
}

export default TodoInput
