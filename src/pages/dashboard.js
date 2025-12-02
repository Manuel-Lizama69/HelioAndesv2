import React from 'react';
import SideMenu from '../components/sidemenu';
import Kpis from '../components/kpis';

function Dashboard() {
  return (
    <div className="wrapper">
      <SideMenu />
      <Kpis />
    </div>
  );
}

export default Dashboard;
