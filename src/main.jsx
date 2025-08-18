import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/js/bootstrap.min.js' /* lógica de js para los componentes de bootstrap */
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Incio from './pages/Incio.jsx'
import Productos from './pages/Productos.jsx'
import Servicios from './pages/Servicios.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Contacto from './pages/Contacto.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'
import Navbar from './components/Rutas/Navbar.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Navbar/>
        <div className="container">
            <Routes>
                <Route path="/" element={<Incio/>} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/servicios" element={<Servicios />} />
                <Route path="/nosotros" element={<Nosotros />} />
                <Route path="/contacto" element={<Contacto/>} />
                <Route path="*" element={<NoEncontrado />} />
            </Routes>
        </div>
        <App />,
    </BrowserRouter>
    
)
