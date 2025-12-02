import React from 'react';
import { Container } from 'react-bootstrap';

function FooterPrincipal() {
    const currentYear = new Date().getFullYear();

    return (
        <div className='footerSection row'>
        <footer className="container text-light text-center py-4 mt-5">
            <Container>
                <div className="mb-3 d-flex">

                    <p className="mb-0">
                        © {currentYear} HelioAndes Energía.
                    </p>
                    <div className="align-right ms-auto">
                    <a href="/privacidad" className="text-light text-decoration-none mx-2">Privacidad</a>
                    <span className="mx-2">-</span>
                    <a href="/terminos" className="text-light text-decoration-none mx-2">Términos </a>
                    <span className="mx-2">-</span>
                    <a href="/dashboard" className="text-light text-decoration-none mx-2">Dashboard </a>
                    </div>
                </div>
                
            </Container>
        </footer>
        </div>
    );
}

export default FooterPrincipal;
