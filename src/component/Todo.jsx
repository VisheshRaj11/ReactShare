import React, { useContext } from 'react'
import ThemeContext from '../context/ThemeContexr'

const Todo = ({ todoList }) => {
    const {theme} = useContext(ThemeContext);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {todoList.map((todo, idx) => (
        <div 
          key={idx}
          className={`border rounded-lg p-4 shadow ${theme === "dark"? "bg-white/10":"bg-black text-white"} flex flex-col justify-between`}
        >
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-yellow-400">{todo.task}</p>
            <p className="text-purple-600">{todo.description}</p>
            <p className="text-gray-500">
              {String(todo.completed)}
            </p>
            <p className="text-gray-500">{todo.priority}</p>
          </div>

          <div className="flex justify-between mt-4">
            <button className="bg-red-500 text-white rounded px-3 py-1 text-xs hover:bg-red-600">
              Delete
            </button>
            <button className="bg-green-500 text-white rounded px-3 py-1 text-xs hover:bg-green-600">
              Edit
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Todo
