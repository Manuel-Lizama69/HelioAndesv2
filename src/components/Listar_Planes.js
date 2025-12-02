import React from 'react';
import SideMenu from '../components/sidemenu';
import ListadorPlanes from '../pages/ListaPlanes'
function ListadoPlanes(){
    return(
        <div>
            <SideMenu/>
            <ListadorPlanes/>
        </div>
    );
}

export default ListadoPlanes;