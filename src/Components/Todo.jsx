import React, { useRef, useState, useEffect } from 'react'
import todo_icon from "../assets/todo_icon.png";
import TodoList from './TodoList';

const Todo = () => {

    const [todo, setTodo] = useState(() => {
        const stored = localStorage.getItem("todos");
        return stored ? JSON.parse(stored) : [];
    });

    const inputValue = useRef();

    const add = () => {
        const inputText = inputValue.current.value.trim();
        if (inputText === "") return;

        const newTodo = {
            id: Date.now(),
            text: inputText,
            isComplete: false,
        }

        setTodo((prev) => [...prev, newTodo]);
        inputValue.current.value = "";
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") add();
    }

    const deleteTodo = (id) => {
        setTodo((prev) => prev.filter((todo) => todo.id !== id));
    }

    const toggle = (id) => {
        setTodo((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, isComplete: !item.isComplete }
                    : item   // ✅ was incorrectly returning `prev` before
            )
        );
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todo));
    }, [todo]);

    return (
        <div className=' w-full max-w-lg mx-auto bg-white min-h-64 max-h-[90vh] rounded-2xl overflow-hidden flex flex-col p-5 sm:p-8 shadow-md'>

            {/* Header */}
            <div className='flex items-center gap-2 mb-4'>
                <img src={todo_icon} alt="" className='w-7 h-7 sm:w-8 sm:h-8 shrink-0' />
                <h1 className='text-2xl sm:text-3xl font-semibold truncate'>To do List App</h1>
            </div>

            {/* Input Row */}
            <div className='flex items-center gap-2 mb-4'>
                <input
                    type="text"
                    ref={inputValue}
                    onKeyDown={handleKeyDown}
                    className='flex-1 min-w-0 bg-gray-200 pl-4 h-11 sm:h-12 rounded-2xl outline-none text-slate-700 focus:ring-2 ring-orange-400 text-base sm:text-lg placeholder:text-sm sm:placeholder:text-base'
                    placeholder='Enter the task.....'
                />
                <button
                    onClick={add}
                    className='shrink-0 bg-orange-400 px-4 h-11 sm:h-12 rounded-2xl cursor-pointer text-white text-base sm:text-lg font-medium hover:bg-orange-500 transition-colors'
                >
                    Add <span className='text-xl'>+</span>
                </button>
            </div>

            {/* Todo List — scrollable */}
            <div className='overflow-y-auto flex-1 pr-1'>
                {todo.length === 0 && (
                    <p className='text-center text-slate-400 mt-6 text-sm'>No tasks yet. Add one above!</p>
                )}
                {todo.map((item) => (
                    <TodoList
                        key={item.id}          // ✅ use id not index
                        text={item.text}
                        id={item.id}
                        isComplete={item.isComplete}
                        deleteTodo={deleteTodo}
                        toggle={toggle}
                    />
                ))}
            </div>

        </div>
    )
}

export default Todo