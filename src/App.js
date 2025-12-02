import './index.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Landing
import NavbarPrincipal from './components/Navbar';
import FooterPrincipal from './components/Footer';
import HeroPrincipal from './components/Hero';
import ServiciosPrincipal from './components/Servicios';
import SolucionesPrincipal from './components/Soluciones';
import CalculadoraPrincipal from './components/CalculadoraIntegral';
import PlanesPrincipal from './components/Planes';
import TestimoniosPrincipal from './components/Testimonios';
import FAQPrincipal from './components/FAQ';
import ContactoPrincipal from './components/Contacto';


// Dashboard
import Dashboard from './pages/dashboard';
import ListadoPlanes from './components/Listar_Planes'
import DetallePlan from './pages/DetallePlan';
import ListadoServicios from './components/Listar_Servicios';
import DetalleServicios from './pages/DetalleServicio';
//import ListadoUsuarios from './pages/ListadoUsuarios';

// ⭐ Wrapper para detectar rutas
function AppWrapper() {
  const location = useLocation();

  // Si la ruta empieza con /dashboard, ocultar navbar/footer
  const hideLayout = location.pathname.startsWith("/dashboard");

  return (
    <>
      {/* Navbar solo en landing/páginas normales */}
      {!hideLayout && <NavbarPrincipal />}

      {/* Contenedor principal */}
      <div className={hideLayout ? "dashboard-wrapper" : "container"}>
        <Routes>

          {/* LANDING */}
          <Route
            path="/"
            element={
              <>
                <HeroPrincipal />
                <ServiciosPrincipal />
                <SolucionesPrincipal />
                <CalculadoraPrincipal />
                <PlanesPrincipal />
                <TestimoniosPrincipal />
                <FAQPrincipal />
                <ContactoPrincipal />
              </>
            }
          />

          {/* DASHBOARD */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/planes" element={<ListadoPlanes />} />
          <Route path="/dashboard/planes/:id" element={<DetallePlan />} />
          <Route path="/dashboard/servicios" element={<ListadoServicios />} />
          <Route path="/dashboard/servicios/:id" element={<DetalleServicios />} />

        </Routes>
      </div>

      {/* Footer solo en landing/páginas normales */}
      {!hideLayout && <FooterPrincipal />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
