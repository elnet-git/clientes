import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import MainLayout from "./components/Layout/MainLayout";


import Dashboard from "./pages/Dashboard";

import Clientes from "./pages/Clientes";




export default function App(){



return (

<BrowserRouter>


<MainLayout>


<Routes>


<Route

path="/"

element={<Dashboard/>}

/>



<Route

path="/clientes"

element={<Clientes/>}

/>



</Routes>


</MainLayout>



</BrowserRouter>


)


}