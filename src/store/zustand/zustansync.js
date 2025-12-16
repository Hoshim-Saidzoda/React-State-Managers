import { create } from "zustand";

const useSyncStore = create((set, get) => ({
  data: [
    { id: 1, title: "ef", image:"https://media.istockphoto.com/id/1354066936/ru/%D1%84%D0%BE%D1%82%D0%BE/%D1%82%D0%B5%D0%B9%D1%82%D0%BE-%D0%B2-%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B5-%D0%B2%D0%B5%D0%B9%D0%B3%D0%B0%D1%81-%D0%BF%D1%80%D0%B8%D1%80%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9-%D0%BF%D0%B0%D1%80%D0%BA-%D1%81%D0%BE%D0%BC%D1%8C%D0%B5%D0%B4%D0%BE-%D0%B8-%D0%B1%D0%B8%D0%BE%D1%81%D1%84%D0%B5%D1%80%D0%BD%D1%8B%D0%B9-%D0%B7%D0%B0%D0%BF%D0%BE%D0%B2%D0%B5%D0%B4%D0%BD%D0%B8%D0%BA-%D0%B0%D1%81%D1%82%D1%83%D1%80%D0%B8%D1%8F-%D0%B8%D1%81%D0%BF%D0%B0%D0%BD%D0%B8%D1%8F.jpg?s=612x612&w=0&k=20&c=wnNYJWlh_5Da1IByGJSZPtVfJRmpO4URPqtm_nW9tpY=",status: false },
    { id: 2, title: "udemed",image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDDt262KpTyhswp1yd83dA1HNHBsJRZSuWA&s", status: true },  
    { id: 3, title: "ef", image:"https://media.istockphoto.com/id/1354066936/ru/%D1%84%D0%BE%D1%82%D0%BE/%D1%82%D0%B5%D0%B9%D1%82%D0%BE-%D0%B2-%D0%B4%D0%B5%D1%80%D0%B5%D0%B2%D0%BD%D0%B5-%D0%B2%D0%B5%D0%B9%D0%B3%D0%B0%D1%81-%D0%BF%D1%80%D0%B8%D1%80%D0%BE%D0%B4%D0%BD%D1%8B%D0%B9-%D0%BF%D0%B0%D1%80%D0%BA-%D1%81%D0%BE%D0%BC%D1%8C%D0%B5%D0%B4%D0%BE-%D0%B8-%D0%B1%D0%B8%D0%BE%D1%81%D1%84%D0%B5%D1%80%D0%BD%D1%8B%D0%B9-%D0%B7%D0%B0%D0%BF%D0%BE%D0%B2%D0%B5%D0%B4%D0%BD%D0%B8%D0%BA-%D0%B0%D1%81%D1%82%D1%83%D1%80%D0%B8%D1%8F-%D0%B8%D1%81%D0%BF%D0%B0%D0%BD%D0%B8%D1%8F.jpg?s=612x612&w=0&k=20&c=wnNYJWlh_5Da1IByGJSZPtVfJRmpO4URPqtm_nW9tpY=",status: false },
    { id: 4, title: "udemed",image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDDt262KpTyhswp1yd83dA1HNHBsJRZSuWA&s", status: true }
  
  ],

  inpTitle: "",
  editId: null,
  searchQuery: "",
  filter: "all",

  currentUser: null,  

  deleteUser: (id) =>
    set((state) => ({ data: state.data.filter((item) => item.id !== id) })),

  setInpTitle: (value) => set({ inpTitle: value }),

  addUser: () =>
    set((state) => {
      const newUser = { id: Date.now(), title: state.inpTitle, status: false };
      return { data: [...state.data, newUser], inpTitle: "" };
    }),

  startEdit: (id, title) => set({ editId: id, inpTitle: title }),

  saveEdit: () =>
    set((state) => ({
      data: state.data.map((item) =>
        item.id === state.editId ? { ...item, title: state.inpTitle } : item
      ),
      editId: null,
      inpTitle: "",
    })),

  toStatus: (id) =>
    set((state) => ({
      data: state.data.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      ),
    })),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilter: (filter) => set({ filter }),

   setCurrentUser: (user) => set({ currentUser: user }),
  clearCurrentUser: () => set({ currentUser: null }),
}));

export default useSyncStore;
