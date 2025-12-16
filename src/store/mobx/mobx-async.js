import { makeAutoObservable, runInAction } from "mobx";

const API = "https://689efd573fed484cf878a8e9.mockapi.io/users";

class TodoStore {
  todos = [];
  search = "";
  select = "all";
  currentTodo = null;

  constructor() {
    makeAutoObservable(this);
  }

  get filteredTodos() {
    let filtered = this.todos.filter(t =>
      t.name.toLowerCase().includes(this.search.toLowerCase())
    );

    if (this.select === "active") filtered = filtered.filter(t => t.status);

    if (this.select === "inactive") filtered = filtered.filter(t => !t.status);

    return filtered;
  }

  getTodos = async () => {
    try {
      const res = await fetch(API);

      const data = await res.json();

      runInAction(() => {

        this.todos = data;

      });
    } catch (error) {

      console.error(error);
    }
  };

  addTodo = async (newTodo) => {

    try {
      const res = await fetch(API, {
        
        method: "POST",

        headers: { "Content-Type": "application/json" },

        body: JSON.stringify(

          { ...newTodo, status: false }

        ),
      });

      const data = await res.json();

      runInAction(() => {

        this.todos.push(data);

      });
    } catch (error) {
      console.error(error);
    }
  };

  deleteTodo = async (id) => {
    try {
      await fetch(`${API}/${id}`,
         { method: "DELETE" });
      runInAction(() => {

        this.todos = this.todos.filter(t => t.id !== id);
      });
    } catch (error) {
      console.error(error);
    }
  };

  editTodo = async (id, updatedData) => {
    try {
      const todo = this.todos.find(t => t.id === id);

      if (!todo) return;

      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...todo, ...updatedData }),

      });

      const data = await res.json();

      runInAction(() => {

        this.todos = 

        this.todos.map(t => (t.id === id ? data : t));
      });
    } catch (error) {
      console.error(error);
    }
  };

  toggleComplete = async (todo) => {

    try {
      const res = await fetch(`${API}/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({ ...todo, status: !todo.status }),
      });

      const data = await res.json();

      runInAction(() => {
        this.todos = 
        
        this.todos.map(t => (t.id === todo.id ? data : t));
      });
    } catch (error) {
      console.error(error);
    }
  };

  getTodoById = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`);
      const data = await res.json();
      runInAction(() => {
        this.currentTodo = data;
      });
    } catch (error) {
      console.error(error);
    }
  };

  setSearch = (value) => (this.search = value);
  setSelect = (value) => (this.select = value);
}export const todoStore = new TodoStore();
