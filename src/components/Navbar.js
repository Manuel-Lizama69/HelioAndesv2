import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";

function NavbarPrincipal() {
    return (
        <Navbar expand="lg" className="navbarSection bg-body-tertiary">
            <Container>
                <Navbar.Brand as={Link} to="/">HelioAndes</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">

                        <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                        <Nav.Link as={Link} to="/servicios">Servicios</Nav.Link>
                        <Nav.Link as={Link} to="/soluciones">Soluciones</Nav.Link><Nav.Link as={Link} to="/demo-calculadora">Demo</Nav.Link>
                        <Nav.Link as={Link} to="/planes">Planes</Nav.Link>
                        <Nav.Link as={Link} to="/testimonios">Testimonios</Nav.Link>
                        <Nav.Link as={Link} to="/faq">FAQ</Nav.Link>
                        <Nav.Link as={Link} to="/contacto">Contacto</Nav.Link>

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarPrincipal;
