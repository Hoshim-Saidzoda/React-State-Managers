import { atom } from "jotai";
import { useAtom } from "jotai";

const API = "https://689efd573fed484cf878a8e9.mockapi.io/users";

export const usersAtom = atom([]);

export const searchAtom = atom("");

export const selectAtom = atom("all");


export const fetchUsersAtom = atom(null, 

  async (get, set) => {

  try {


    const res = await fetch(API);

    const data = await res.json();

    set(usersAtom, data);

  } catch (error) {
    
    console.error(error);
  }
});

export const addUserAtom = atom(null, 
  async (get, set, newUser) => {
  try {
    const res = await fetch(API, {
      method: "POST",

      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({ ...newUser, active: true }),

    });

    const data = await res.json();


    set(usersAtom, 

      [...get(usersAtom), data]);

  } catch (error) {

    console.error(error);
  }
});

export const editUserAtom = atom(null,

   async (get, set, { id, updates }) => {
  try {
    const res = await fetch(`${API}/${id}`, {

      method: "PUT",

      headers: { "Content-Type": "application/json" },


      body: JSON.stringify(updates),

    });
    const data = await res.json();
    set(usersAtom, 

      get(usersAtom).map(u => 

        (u.id === id ? data : u)));

  } catch (error) {

    console.error(error);
  }
});

export const deleteUserAtom = atom(null,

   async (get, set, id) => {
  try {
    await fetch(`${API}/${id}`, 
      { method: "DELETE" });
    set(usersAtom,
       get(usersAtom).filter(u => u.id !== id));
  } catch (error) {
    console.error(error);
  }
});

export const toggleActiveAtom = atom(null, 

  async (get, set, id) => {
  try {
    const user = get(usersAtom).find(u => u.id === id);

    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({ ...user, 
        
        active: !user.active }),
    });

    const data = await res.json();
    
    set(usersAtom,
       get(usersAtom).map(u => 

        (u.id === id ? data : u)));

  } catch (error) {

    console.error(error);
  }
});


export const filteredUsersAtom = atom((get) => {

  const search = get(searchAtom).toLowerCase();

  const select = get(selectAtom);

  return get(usersAtom)
    .filter(u => u.name.toLowerCase().includes(search))


    .filter(u => (select === "active" ? 

      u.active : select == "inactive" ?
      
       !u.active : true));
});

export const currentTodoAtom = atom(null);

export const getTodoByIdAtom = atom(null, async (get, set, id) => {
  try {
    const res = await fetch(`${API}/${id}`);
    const todo = await res.json();
    set(currentTodoAtom, todo);
  } catch (error) {
    console.error(error);
  }
});

const useTodoStore = () => {
  const [currentTodo] = useAtom(currentTodoAtom);
  const [, getTodoById] = useAtom(getTodoByIdAtom);
  return { currentTodo, getTodoById };
};

export default useTodoStore;
