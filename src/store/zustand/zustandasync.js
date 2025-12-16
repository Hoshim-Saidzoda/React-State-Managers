import React from "react";
import { create } from "zustand";

const API = "https://689efd573fed484cf878a8e9.mockapi.io/users";

const useTodoStore = create((set, get) => ({
  data: [],
  currentTodo: null,

  getTodos: async () => {
    try {
      const res = await fetch(API);
      const todos = await res.json();
      set({ data: todos });
    } catch (error) {
      console.error(error);
    }
  },

  getTodoById: async (id) => {
    try {
      const res = await fetch(`${API}/${id}`);
      const todo = await res.json();
      set({ currentTodo: todo });
    } catch (error) {
      console.error(error);
    }
  },

  addTodo: async (todo) => {
    try {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...todo, status: false }),
      });
      get().getTodos();
    } catch (error) {
      console.error(error);
    }
  },

  editTodo: async (todo) => {
    try {
      await fetch(`${API}/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo),
      });
      get().getTodos();
    } catch (error) {
      console.error(error);
    }
  },

  deleteTodo: async (id) => {
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      get().getTodos();
    } catch (error) {
      console.error(error);
    }
  },

  toggleComplete: async (todo) => {
    try {
      await fetch(`${API}/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...todo, status: !todo.status }),
      });
      get().getTodos();
    } catch (error) {
      console.error(error);
    }
  },
}));

export default useTodoStore;
