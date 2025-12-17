import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { v4 as uuidv4 } from 'uuid';
import './App.css'
import Navbar from './Navbar.jsx'




function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, setshowfinished] = useState(true)
  useEffect(() => {
  let todostring = localStorage.getItem("todos")
  if (todostring){
    let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
  }
  }, [])
  


  const saveToLS = (todos)=>{
    localStorage.setItem("todos", JSON.stringify(todos))

  }

  
  const handlechange = (e) => {
    setTodo(e.target.value);
  }
  const handleAdd = (e) => {
    setTodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
    setTodo(" ")
   saveToLS(todos);
  }

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newtodos = [...todos];
    newtodos[index].iscompleted = !newtodos[index].iscompleted;
    setTodos(newtodos);
   saveToLS(newtodos);



  }
  const handleDelete = (e, id) => {

    let newtodos = todos.filter(item => {
      return item.id !== id;
    });

    setTodos(newtodos)
   saveToLS(newtodos);

  }
  const handleEdit = (e, id) => {
    let t = todos.filter(item => {
      return item.id === id;
    })
    setTodo(t[0].todo)

    let newtodos = todos.filter(item => {
      return item.id !== id;
    });

    setTodos(newtodos)
   saveToLS(newtodos);

  }
  const togglefinished = (e)=>{
    setshowfinished(!showfinished)

  }


  return (
    <>
      <Navbar />
      <div className=" mx- 3  md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2 ">
        <h1 className='font-bold text-center text-lg'>iTask - Manage your todos at one place</h1>
        <div className="addtodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add Todo</h2>
          <input type='text' className='w-full bg-white rounded-full px-5 py-1' value={todo} onChange={handlechange} />
          <button className='bg-violet-800 hover:bg-violet-950 disabled: bg-violet-700 p-2 py-1 text-sm font-bold text-white rounded-md ' onClick={handleAdd} disabled = {todo.length<=3}>Save</button>
        </div>
        <input type='checkbox' checked = {showfinished} onChange={togglefinished} className='my-4'/>Show finished
        <h2 className='text-lg font-bold'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item => {
            return (showfinished || !item.iscompleted) && <div key={item.id} className="todo flex  my-3  w-1/2 justify-between ">
              <div className='flex gap-5'>
                <input type="checkbox" checked={item.iscompleted} name={item.id} onChange={handlecheckbox} />
                <div className={item.iscompleted ? "line-through" : ""} >{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'>Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'>Delete</button>
              </div>
            </div>
          })}
        </div>

      </div>
    </>
  )
}

export default App
