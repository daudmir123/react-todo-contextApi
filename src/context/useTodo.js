import { createContext, useContext } from "react";

export const TodoContext = createContext({
  // why we take default values like this, why we have taken todos as array then add obj init

  todos: [
    {
      id: 1,
      todo: "Im tdo",
      completed: false,
    },
  ],
  addTodo: (todo) => {},
  //   why todo is taken as parameter here
  editTodo: (id, todo) => {},
  deleteTodo: (id) => {},
  completeTodo: (id) => {},
});

export const TodoProvider = TodoContext.Provider;

export function useTodo() {
  return useContext(TodoContext);
}
