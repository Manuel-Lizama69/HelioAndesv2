import React from 'react';
import { Accordion, Card, Container } from 'react-bootstrap';

function FAQPrincipal() {
    return (
        <Container className="mt-4 mb-4 p-3 rounded">
            <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                <h4 className="mb-0">FAQ</h4>
                <span className='text-muted text-center text-md-end'>
                    Preguntas frecuentes.
                </span>
            </div>

            {/* Cada pregunta en su propia tarjeta */}
            <Card className="mb-3 shadow-sm">
                <Card.Body>
                    <Accordion alwaysOpen>
                        <Accordion.Item eventKey="0">
                            <Accordion.Header>¿Incluye trámites y certificación?</Accordion.Header>
                            <Accordion.Body>
                                "Sí, todos nuestros servicios incluyen los trámites necesarios y la certificación correspondiente."
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Card.Body>
            </Card>

            <Card className="mb-3 shadow-sm">
                <Card.Body>
                    <Accordion alwaysOpen>
                        <Accordion.Item eventKey="1">
                            <Accordion.Header>¿Ofrecen financiamiento?</Accordion.Header>
                            <Accordion.Body>
                                Sí, ofrecemos opciones de financiamiento para que puedas pagar tu compra de forma cómoda
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Card.Body>
            </Card>

            <Card className="mb-3 shadow-sm">
                <Card.Body>
                    <Accordion alwaysOpen>
                        <Accordion.Item eventKey="2">
                            <Accordion.Header>¿Tienen despacho a regiones?</Accordion.Header>
                            <Accordion.Body>
                                ¡Sí! Realizamos despachos a todas las regiones del país. Los tiempos y costos de envío se calculan al momento de realizar tu compra.
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Card.Body>
            </Card>
        </Container>
    );
}

export default FAQPrincipal;
