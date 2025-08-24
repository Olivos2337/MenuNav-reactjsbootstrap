import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/js/bootstrap.min.js' /* lógica de js para los componentes de bootstrap */
import './index.css'
import { BrowserRouter } from 'react-router'
import Navbar from './components/Rutas/Navbar.jsx'
import Rutas from './routes/Rutas.jsx'



createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Navbar/>
        <div className="container">
           <Rutas />
        </div>
    </BrowserRouter>
    
)
