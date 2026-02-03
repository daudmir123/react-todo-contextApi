import { useEffect, useState } from "react";
import { TodoProvider } from "./context";
import TodoForm from "./components/TodoForm";
import TodoItems from "./components/TodoItems";
function App() {
  // why we have taken empty arrray here. not an obj
  // Should the state "todos" and value "todos" same and should be of same name?
  // state array mai b sary todos hein. Aur har todo ek obj ha
  const [todos, setTodo] = useState([]);
  // why here we using different parameter. From the one taken on Usetodo
  const addTodo = (todo) =>
    // why here use spread operator with todo
    setTodo((prevTodos) => [{ id: Date.now(), ...todo }, ...prevTodos]);

  const editTodo = (id, todo) =>
    setTodo((prevTodos) =>
      prevTodos.map((singleTodo) => (singleTodo.id === id ? todo : singleTodo))
    );

  const deleteTodo = (id) =>
    setTodo((prevTodos) =>
      prevTodos.filter((singleTodo) => singleTodo.id != id)
    );

  const completeTodo = (id) =>
    setTodo((prevTodos) =>
      prevTodos.map((singleTodo) =>
        singleTodo.id === id
          ? { ...singleTodo, completed: !singleTodo.completed }
          : singleTodo
      )
    );

  useEffect(() => {
    // demummy data name
    const todos = JSON.parse(localStorage.getItem("todos"));
    if (todos && todos.length > 0) {
      setTodo(todos);
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      // values waly todos sary to do hein
      value={{ todos, addTodo, editTodo, deleteTodo, completeTodo }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Todo App</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItems todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}
export default App;
