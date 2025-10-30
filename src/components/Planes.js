import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';

function PlanesPrincipal() {
    return (
        <Container className="mt-4 mb-4 p-3 rounded">
            <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                <h4 className="mb-0">Planes</h4>
                <span className='text-muted text-center text-md-end'>
                    Elige el plan que se ajusta a tu proyecto.
                </span>
            </div>

            <Row className="g-4">
                <Col xs={12} md={4}>
                    <Card className="h-100 text-center shadow-sm">
                        <Card.Body>
                            <Card.Title className='mt-2'><span className="rounded-pill"style={{backgroundColor: '#298F91',color: 'white',fontSize: '0.75rem', padding: '0.25rem 0.6rem'}}>Básico</span>
                            </Card.Title>
                            <Card.Subtitle className="mt-3 mb-2 fs-5 fw-bold">3–5 kW</Card.Subtitle>
                            <Card.Text>
                                Estudio energético<br />
                                Instalacion estándar<br />
                                Monitoreo básico
                            </Card.Text>
                            <Button className='mt-2' style={{ backgroundColor: '#298F91', borderColor: '#1B5D5E' }}>Solicitar evaluación</Button>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={4}>
                    <Card className="h-100 text-center shadow-sm">
                        <Card.Body>
                            <Card.Title className='mt-2'><span className="rounded-pill"style={{backgroundColor: '#298F91',color: 'white',fontSize: '0.75rem', padding: '0.25rem 0.6rem'}}>Optimizado</span>
                            </Card.Title>
                            <Card.Subtitle className="mt-3 mb-3 fs-5 fw-bold">10-15kW</Card.Subtitle>
                            <Card.Text>
                                Estudio avandzado<br />
                                Instalacion optimizada<br />
                                Monitore avanzado
                            </Card.Text>
                            <Button className='mt-2' style={{ backgroundColor: '#298F91', borderColor: '#1B5D5E' }}>Solicitar evaluación</Button>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={4}>
                    <Card className="h-100 text-center shadow-sm">
                        <Card.Body>
                            <Card.Title className='mt-2'><span className="rounded-pill"style={{backgroundColor: '#298F91',color: 'white',fontSize: '0.75rem', padding: '0.25rem 0.6rem'}}>Autónomo</span></Card.Title>
                            <Card.Subtitle className="mt-3 mb-3 fs-5 fw-bold">Híbrido + baterías</Card.Subtitle>
                            <Card.Text>
                                Diseño off-grid<br />
                                Almacenamiento<br />
                                Soporte preferente
                            </Card.Text>
                            <Button className='mt-2' style={{ backgroundColor: '#298F91', borderColor: '#1B5D5E' }}>Solicitar evaluación</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default PlanesPrincipal;
