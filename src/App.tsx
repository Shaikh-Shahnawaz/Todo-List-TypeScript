import { useEffect, useState } from "react"
import { TodoProvider, type Todo } from "./contexts";
import {TodoForm,TodoItem} from "./components";

function App() {

  const [allTodos,setAllTodos] = useState<Todo[]>([]);
  
  const addTodo = (todo:Todo)=>{
    setAllTodos((prev)=>[...prev,todo])
  }

  const updateTodo = (id:number,updatedTodo:Todo)=>{
    function cb(prev:Todo[]):Todo[]{
      const data = prev.map((singleTodo)=>singleTodo.id === id ? updatedTodo : singleTodo)
      return data
    }
    setAllTodos(cb)
  }

  const deleteTodo = (id:number)=>{
    function cb(prev:Todo[]):Todo[]{
      const data = prev.filter((singleTodo)=>singleTodo.id !== id)
      return data
    }
    setAllTodos(cb)
  }

  const toggleTodo = (id:number,toggleVal:boolean)=>{
    function cb(prev:Todo[]):Todo[]{
      const data = prev.map((singleTodo)=>singleTodo.id === id ? {...singleTodo,completed:toggleVal} : singleTodo)
      return data
    }
    setAllTodos(cb)
  }
  
  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos") || "[]");
    setAllTodos(todos);
  }, []);

  useEffect(()=>{
    if(allTodos && allTodos.length > 0){
      localStorage.setItem("todos", JSON.stringify(allTodos));
    }
  },[allTodos])

  return (
    <TodoProvider value={{allTodos,addTodo,updateTodo,deleteTodo,toggleTodo}} >

   <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-3xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                          {
                          allTodos.map((ele)=>(
                        <div key={ele.id} className="w-full" >
                              <TodoItem singleTodo={ele} />
                        </div>
                            ))
                          }
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

export default App
