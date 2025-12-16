import React from "react";

import { atom } from "jotai";

 export const dataAtom = atom([

  { id: 1, title: "maksim", active: true }, 

  {id:2 , title:"azamat", active: false},

  {id:3 , title:"Ali", active: false}
]);

export const inpTitleAtom = atom("");   

export const editIdAtom = atom(null);

 export const searchAtom = atom("");

export const filterAtom = atom("all");

 export const setSearchAtom = atom(null,

   (get, set, query) => set(searchAtom, query));


export const setFilterAtom = atom(null, 

  (get, set, filter) => set(filterAtom, filter));

export const addUserAtom = atom(null, 
  (get, set) => {

  const title = get(inpTitleAtom);
  if (!title) return;

  set(dataAtom, [...get(dataAtom), 

    { id: Date.now(), title, active: true }]);

  set(inpTitleAtom, "");
});

export const deleteUserAtom = 

atom(null, (get, set, id) =>

  set(dataAtom, 

    get(dataAtom).filter(u => u.id !== id))
);

export const startEditAtom = atom(null,

   (get, set, { id, title }) => {

  set(editIdAtom, id);

  set(inpTitleAtom, title);
});

export const saveEditAtom = atom(null, (get, set) => {

  const id = get(editIdAtom);

  const title = get(inpTitleAtom).trim();

  if (!title) return;

  set(dataAtom, get(dataAtom).map(u => u.id === id ? { ...u, title } : u));

  set(editIdAtom, null);

  set(inpTitleAtom, "");
});

export const toggleActiveAtom = atom(null, (get, set, id) =>

  set(dataAtom, get(dataAtom).map(u => u.id === id ?
     { ...u, active: !u.active } : u))
);

 export const filteredUsersAtom = atom(get => {

  const search = get(searchAtom).toLowerCase();

  const filter = get(filterAtom);
  
  return get(dataAtom)

    .filter(u => u.title.toLowerCase().includes(search))

    .filter(u => filter == "all" ? true : 
      filter == "active" ? u.active : !u.active);
});
