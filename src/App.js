import './App.css';
import CalculadoraPrincipal from './components/CalculadoraIntegral';
import NavbarPrincipal from './components/Navbar'

function App() {
  return (
    <div className="">
      <NavbarPrincipal/>
      <div className='container'>
      
      <CalculadoraPrincipal/>
      
      </div>
      
    </div>
  );
}

export default App;
