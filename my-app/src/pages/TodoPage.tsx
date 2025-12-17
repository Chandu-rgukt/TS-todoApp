import React, { useState } from 'react'
import TodoInput from '../components/TodoInput'
import TodoItem from '../components/TodoItem'
import type { Todo } from '../types/todo'



const TodoPage = () => {
    const [getTodo, setTodo] = useState<string>("")
    const [todoList, setTodolist] = useState<Todo[]>([])

    const handleSubmit =(e:React.FormEvent)=>{
        e.preventDefault();
        if(getTodo){
            const newTod:Todo={
                id:Date.now(),
                task:getTodo,
                isDone:false
            }
            setTodolist([...todoList,newTod])
        }
    }

  return (
    <div className="flex flex-col 
        rounded-lg p-5
        w-[50vh] h-[80vh] bg-gradient-to-r
      from-blue-400 to-purple-600">
      <h3 className='font-bold text-white text-center'>TODO TASKS</h3>
      <TodoInput getTodo={getTodo} setTodo={setTodo} handleSubmit={handleSubmit}/>
      <ul className='mt-10'>
        {todoList.map(todo=>(
            <li key={todo.id}><TodoItem todo={todo} todoList={todoList} setTodoList={setTodolist}/></li>
        ))}
      </ul>

    </div>
  )
}

export default TodoPage
