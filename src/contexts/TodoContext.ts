import { createContext, useContext } from "react"

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface TodoContextType {
  allTodos: Todo[];
  addTodo: (todo: Todo) => void;
  updateTodo: (id: number, updatedTodo:Todo) => void;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number,toggleVal:boolean) => void;
}
export const TodoContext = createContext<TodoContextType>({
  allTodos: [],
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleTodo: () => {},
});

export const useTodo = () => {
  return useContext(TodoContext);
};

export const TodoProvider = TodoContext.Provider;
