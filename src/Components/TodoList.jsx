import React from 'react'
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import { LuTrash2 } from "react-icons/lu";

const TodoList = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className='flex items-center my-3 gap-2 justify-between cursor-pointer min-w-0'>
      
      <div
        onClick={() => toggle(id)}
        className='flex items-center gap-3 min-w-0 flex-1'
      >
        <img
          src={isComplete ? tick : not_tick}
          alt=""
          className='w-6 h-6 sm:w-7 sm:h-7 shrink-0'
        />
        <p className={`text-slate-700 ml-2 sm:ml-4 text-base sm:text-xl wrap-break-words break-all min-w-0 flex-1 ${isComplete ? "line-through" : ""}`}>
          {text}
        </p>
      </div>

      <div
        className='cursor-pointer text-slate-700 shrink-0 ml-2 p-1 hover:text-red-500 transition-colors'
        onClick={() => deleteTodo(id)}
      >
        <LuTrash2 size={20} />
      </div>

    </div>
  )
}

export default TodoList