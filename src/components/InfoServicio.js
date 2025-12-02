import React from 'react';
import SideMenu from '../components/sidemenu';
import DetalleServicio from '../pages/DetalleServicio';

function InfoServicio() {
  return (
    <div className="wrapper">
      <SideMenu />
      <DetalleServicio />
    </div>
  );
}

export default InfoServicio;
