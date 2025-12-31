// App.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Meals from "./pages/Meals";
import MealDetails from "./pages/MealDetails";
import FirstLayout from "./layout/FirstLayout";




const router = createBrowserRouter([
  {
    path: "/",
    element: <FirstLayout/>,
    children: [
      { index: true, element: <Meals /> },
      { path: "category/:name", element: <Meals /> },
      { path: "meal/:id", element: <MealDetails /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
