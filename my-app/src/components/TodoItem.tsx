import React from 'react'
import type { Todo } from '../types/todo'
import {Cross, Pen, Trash2Icon } from 'lucide-react'


type Props={
    todo:Todo
    todoList:Todo[],
    setTodoList:React.Dispatch<React.SetStateAction<Todo[]>>
}

const TodoItem = ({todo, todoList, setTodoList}:Props) => {
  const strikeText =(id:number)=>{
    const newList = todoList.map(it =>
      it.id === id
      ? { ...it, isDone: !it.isDone }
      : it
  )
    setTodoList(newList)
  }
  return (
    <div className='flex justify-between item-center px-3 py-3 bg-yellow-400 rounded-md'>
      {todo.isDone?(<s className='text-white font-medium text-[20px] cursor-pointer'>{todo.task}</s>):
       (<p className='text-white font-medium text-[20px] cursor-pointer'>{todo.task}</p>)}
     
      <div className='flex gap-2'>
        <Pen size={20}/>
        <Cross size={20} onClick={()=>strikeText(todo.id)}/>
        <Trash2Icon size={20}/>
      </div>
    </div>
  )
}

export default TodoItem
