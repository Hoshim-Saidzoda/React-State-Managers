 import React, { createContext, useContext, useState } from "react";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([
    { id: 1, title: "salom", Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYeXoPJvCJcPL4MhitJzrSvJUSVxz5femYtw&s", status: false },
    { id: 2, title: "shumo", Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUcAWcI9SnKzeQ2g4J698TPfGk3LTghm9iPw&s", status: false },
    { id: 3, title: "soz", Image: "https://www.hollywoodreporter.com/wp-content/uploads/2012/12/img_logo_blue.jpg?w=1440&h=810&crop=1", status: false },
  ]);

  const addTodo = (title) => {
    setTodos(prev => [...prev, { id: Date.now(), title, status: false }]);
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newTitle) => {
    setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, title: newTitle } : todo));
  };

  const toggleStatus = (id) => {
    setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, status: !todo.status } : todo));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, deleteTodo, editTodo, toggleStatus }}>
      {children}
    </TodoContext.Provider>
  );
};

 export const useTodos = () => useContext(TodoContext);
