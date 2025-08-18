import React from 'react'
import itemsMenu from '../../Constants/items-menu'
import NavItem from './NavItem'

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-primary" data-theme>
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Navbar</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                    {itemsMenu.map((item, idx)=>(<NavItem key={`${item.id}-${idx}`} item={item}/>))}
                </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar

// map -> returna un array de la misma cantidad de elementos que itero
// arrow function -> tengo que poner el retorno