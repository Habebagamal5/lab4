import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./Pages/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Shop from "./Pages/Shop";
import AllProducts from "./Pages/Allproducts";
import CategoryProducts from "./Pages/Categoryproducts";
import ProductDetails from "./Pages/Productdetails";
import NotFound from "./Pages/NotFound";

function App() {
  let router = createBrowserRouter([
    {
      path: " ",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <About /> },
        {
          path: "shop",
          element: <Shop />,
          children: [
            { index: true, element: <AllProducts /> }, 
            { path: ":category", element: <CategoryProducts /> }, 
            { path: ":category/:id", element: <ProductDetails /> },  
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
