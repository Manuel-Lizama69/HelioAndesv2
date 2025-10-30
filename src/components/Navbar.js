import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function NavbarPrincipal() {
    return (
        <Navbar expand="lg" className="navbarSection bg-body-tertiary">
            <Container>
                <Navbar.Brand href="#home">HelioAndes</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#home">Inicio</Nav.Link>
                        <Nav.Link href="#link">Servicios</Nav.Link>
                        <Nav.Link href="#link">Soluciones</Nav.Link>
                        <Nav.Link href="#demo-calculadora">DEMO</Nav.Link>
                        <Nav.Link href="#link">Planes</Nav.Link>
                        <Nav.Link href="#link">Testimonios</Nav.Link>
                        <Nav.Link href="#link">FAQ</Nav.Link>
                        <Nav.Link href="#link">Contacto</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarPrincipal;