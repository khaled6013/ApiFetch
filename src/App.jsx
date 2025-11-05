
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import ProductD from './components/ProductD'

let router = createBrowserRouter(createRoutesFromElements(
  <Route>
    <Route index element={<Home></Home>} ></Route>
    <Route path='product/:id' element={<ProductD></ProductD>}></Route>
  </Route>
))

function App() {


  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
