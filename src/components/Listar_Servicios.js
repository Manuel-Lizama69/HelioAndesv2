import React from 'react';
import SideMenu from '../components/sidemenu';
import ListadorServicios from '../pages/ListaServicios'
function ListadoServicios(){
    return(
        <div>
            <SideMenu/>
            <ListadorServicios/>
        </div>
    );
}

export default ListadoServicios;