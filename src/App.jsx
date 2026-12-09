import './App.css'
import Layout from './components/Layout/Layout'
import ProductListContainer from './components/ProductListContainer/ProductListContainer'
import { Route, Routes } from 'react-router-dom'
import TeamContainer from './components/Team/TeamContainer/TeamContainer'
import ProductDetails from './components/ProductDetails/ProductDetails'
import Cart from './components/Cart/Cart'
import Gestion from './components/Gestion/Gestion'
import GestionCupones from './components/GestionCupones/GestionCupones'
import Login from './components/Login/Login'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import NotFound404 from './components/NotFound404/NotFound404'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path='/'
          element={<ProductListContainer message={"Ofertas de la semana"} isOnSale={true}/>}
        />

        <Route
          path='/productos'
          element={<ProductListContainer message={"Nuestros productos"} />}
        />

        <Route
          path='/nosotros'
          element={<TeamContainer message="Nuestro equipo" />}
        />

        <Route
          path='/gestion'
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion message={"Agregar producto"} />
            </ProtectedRoute>
          }
        />

        <Route 
          path='/gestion-cupones'
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />

        <Route 
          path='/productos/:id'
          element={<ProductDetails />}
        />

        <Route 
          path='/carrito'
          element={<Cart />}
        />

        <Route
          path='/login'
          element={<Login />}
        />

        <Route
          path='*'
          element={<NotFound404 />}
        />
      </Route>
    </Routes>
  )
}

export default App
