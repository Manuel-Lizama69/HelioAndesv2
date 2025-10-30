import './index.css';
import CalculadoraPrincipal from './components/CalculadoraIntegral';
import NavbarPrincipal from './components/Navbar'
import FooterPrincipal from './components/Footer';
import ContactoPrincipal from './components/Contacto';
import ServiciosPrincipal from './components/Servicios';
import SolucionesPrincipal from './components/Soluciones';
import PlanesPrincipal from './components/Planes';
import TestimoniosPrincipal from './components/Testimonios';
import FAQPrincipal from './components/FAQ';
import HeroPrincipal from './components/Hero';
function App() {
  return (
    <div className="">
      <NavbarPrincipal />
      <div className='container'>
        <HeroPrincipal /> 
        <ServiciosPrincipal />
        <SolucionesPrincipal />
        <CalculadoraPrincipal />
        <PlanesPrincipal />
        <TestimoniosPrincipal/>
        <FAQPrincipal />
        <ContactoPrincipal />
      </div>
      <FooterPrincipal />
    </div>
  );
}

export default App;
