import { useState } from "react";
import { useTodo } from "../contexts";

function TodoForm() {
    const [todoMsg,setTodoMsg] = useState<string>("")

    const {addTodo} = useTodo()

    const handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault()
        if (!todoMsg.trim()) return;

        addTodo({
            id: Date.now(),
            text: todoMsg.trim(),
            completed: false,
        });

        setTodoMsg("");
    }

    return (
        <form onSubmit={handleSubmit} className="flex">
            <input
            value={todoMsg}
                onChange={(e)=>setTodoMsg(e.target.value)}
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

