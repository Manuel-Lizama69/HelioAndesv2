import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function NavbarPrincipal() {
    return (
        <Navbar expand="lg" className="navbarSection bg-body-tertiary">
            <Container>
                <Navbar.Brand href="#">HelioAndes</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#">Inicio</Nav.Link>
                        <Nav.Link href="#">Servicios</Nav.Link>
                        <Nav.Link href="#">Soluciones</Nav.Link>

                        {/* ⭐ Este es el ÚNICO que hace scroll */}
                        <Nav.Link href="#demo-calculadora">Demo</Nav.Link>

                        <Nav.Link href="#">Planes</Nav.Link>
                        <Nav.Link href="#">Testimonios</Nav.Link>
                        <Nav.Link href="#">FAQ</Nav.Link>
                        <Nav.Link href="#">Contacto</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarPrincipal;
