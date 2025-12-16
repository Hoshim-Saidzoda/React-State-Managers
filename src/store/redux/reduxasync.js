import { createSlice, createAsyncThunk, isAnyOf } from "@reduxjs/toolkit";

const API = "https://689efd573fed484cf878a8e9.mockapi.io/users";

 export const fetchTodos = createAsyncThunk(
  "async/fetchTodos", async () => {
  try {
    const res = await fetch(API);
    return await res.json();
  } catch (error) {
    console.error(error);
   }
});

 export const addTodo = createAsyncThunk(
  "async/addTodo", async ({ name, image }) => {
  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, image, status: false }),
    });
    const res = await fetch(API);
    return await res.json();
  } catch (error) {
   }
});

 export const editTodo = createAsyncThunk(
  "async/editTodo", async (todo) => {
  try {
    await fetch(`${API}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });
    const res = await fetch(API);
    return await res.json();
  } catch (err) {
   }
});

 export const deleteTodo = createAsyncThunk(
  "async/deleteTodo", async (id) => {
  try {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    const res = await fetch(API);
    return await res.json();
  } catch (error) {
   }
});

 export const toggleComplete = createAsyncThunk(
  "async/toggleComplete",
   async (todo) => {
  try {
    await fetch(`${API}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...todo, status: !todo.status }),
    });
    const res = await fetch(API);
    return await res.json();
  } catch (error) {
    console.error(error);
   }
});

 export const getTodoById = createAsyncThunk(
  "async/getTodoById",
   async (id) => {
  try {
    const res = await fetch(`${API}/${id}`);
    return await res.json();
  } catch (error) {
    console.error(error);
   }
});

const initialState = {
  data: [],
  currentTodo: null,
  name: "",
  image: "",
  search: "",
  filterStatus: "all",
  error: null,
};

const asyncSlice = createSlice({
  name: "async",
  initialState,
  reducers: {
    setName: (state, action) => { state.name = action.payload },
    setImage: (state, action) => { state.image = action.payload },
    setSearch: (state, action) => { state.search = action.payload },
    setFilterStatus: (state, action) => { state.filterStatus = action.payload },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTodoById.fulfilled, (state, action) => {
        state.currentTodo = action.payload;
      })
      .addMatcher(
        isAnyOf(
          fetchTodos.fulfilled,
          addTodo.fulfilled,
          editTodo.fulfilled,
          deleteTodo.fulfilled,
          toggleComplete.fulfilled
        ),
        (state, action) => { state.data = action.payload; }
      )
      .addMatcher(
        isAnyOf(
          fetchTodos.rejected,
          addTodo.rejected,
          editTodo.rejected,
          deleteTodo.rejected,
          toggleComplete.rejected,
          getTodoById.rejected
        ),
        (state, action) => { state.error = action.error.message; }
      );
      
  },
});

export const { setName, setImage, setSearch, setFilterStatus } = asyncSlice.actions;
export default asyncSlice.reducer;
