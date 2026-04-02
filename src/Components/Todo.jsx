import React from 'react'
import todo_icon from "../assets/todo_icon.png";
import TodoList from './TodoList';
import { LuBellPlus } from "react-icons/lu";
import { useRef } from 'react';
import { useState } from 'react';
import { useEffect } from 'react';


const Todo = () => {

    const [todo, setTodo] = useState(localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : []);

    const inputValue =  useRef();

    const add =()=>{
        const inputText = inputValue.current.value.trim();
        console.log(inputText)

        if(inputText === ""){
            return null;
        }

        const newTodo = {
            id : Date.now(),
            text: inputText,
            isComplete: false,
        }

        setTodo(
            (prev)=>[...prev,newTodo]
        );

        inputValue.current.value = ""
    }

    const deleteTodo = (id)=>{
        setTodo(
            (prev)=>{
               return prev.filter((todo)=> todo.id !==id)
            }
        )
    }

    const toggle = (id)=>{
        setTodo(
            (prev)=>{
                return prev.map((item)=>{
                    if(item.id === id){
                        return {...item, isComplete : !item.isComplete  }
                    }
                    return  prev;
                })
            }
        )
    }





    useEffect(()=>{
        localStorage.setItem("todos", JSON.stringify(todo))
    }, [todo])

  return (
    <div className='w-lg bg-white h-150 rounded-lg overflow-auto p-8'>

        <div className='flex items-center justify-baseline gap-1'>
            <img src={todo_icon} alt="" className='w-8' />
            <h1 className='text-3xl font-semibold'>To do List App</h1>
        </div>

        <div className='flex items-center justify-center h-20 '>
            <input type="text"ref={inputValue} className='w-100 bg-gray-300 pl-4 h-12 rounded-2xl outline-none text-slate-700 focus:ring-1 ring-orange-400 text-2xl text-shadow-slate-700' placeholder='Enter the task.....' />
            <button onClick={add} className='bg-orange-400 p-2 rounded-2xl h-12 relative right-17 cursor-pointer text-white text-xl'>Add<span className='text-2xl'>+</span> </button>
        </div>

        <div>

            {
                todo.map((item, index)=>{
                    return <TodoList key={index} text={item.text} id={item.id} isComplete={item.isComplete}  deleteTodo={deleteTodo} toggle={toggle} />
                })
            }
        </div>

    </div>
  )
}

export default Todo
