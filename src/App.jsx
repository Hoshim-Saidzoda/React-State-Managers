import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Reduxsync from "./pages/redux/reduxsync";
import Layout from "./layout/layout";
import Reduxasync from "./pages/redux/reduxasync";
import Zustandsync from "./pages/zustand/zustandsync";
import Zustandasync from "./pages/zustand/zustandasync";
import AboutById from "./pages/zustand/InfoById";
import Jotaiasync from "./pages/jotai/async";
import Jotaisync from "./pages/jotai/sync";
import Mobxsync from "./pages/mobx/mobx-sync"
import Mobxasync from "./pages/mobx/mobx-async"
import Context from "./pages/Context/Context"
import ReduxLayout from "./pages/redux/ReduxLayout";
import ZustandLayout from "./pages/zustand/zustandLayout";
import MobxLayout from "./pages/mobx/MobxLayout";
import JotaiLayout from "./pages/jotai/JotaiLayout";
import { ThemeProvider } from "./pages/Context/darc-mode";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Reduxsync /> },
      { path: "Reduxasync", element: <Reduxasync /> },  
      { path: "Zustandsync", element: <Zustandsync /> },  
      { path: "Zustandasync", element: <Zustandasync /> },  
{ path: "sync/:id", element: <AboutById /> },
{ path: "async/:id", element: <AboutById /> },
      { path: "Jotaiasync", element: <Jotaiasync /> },  
      { path: "Jotaisync", element: <Jotaisync /> },  
      { path: "Mobxsync", element: <Mobxsync /> },  
      { path: "Mobxasync", element: <Mobxasync /> },  
      { path: "Context", element: <Context /> },  
      { path: "ReduxLayout", element: <ReduxLayout /> },  
      { path: "ZustandLayout", element: <ZustandLayout /> },  
      { path: "JotaiLayout", element: <JotaiLayout /> },  
      { path: "MobxLayout", element: <MobxLayout /> },  

    ],
  },
]);

const App = () => (
  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>
);

export default App;
