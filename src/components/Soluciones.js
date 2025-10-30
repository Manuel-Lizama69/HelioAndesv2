import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';

function SolucionesPrincipal() {
    return (
        <Container className="mt-4 mb-4 p-3 rounded">
            <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                <h4 className="mb-0">Soluciones</h4>
                <span className='text-muted text-center text-md-end'>
                    Kits residenciales, PyME, off-grid con baterías e híbridos
                </span>
            </div>

            <Row className="g-4">
                <Col xs={12} md={4}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title><span style={{ backgroundColor: '#298F91', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2rem', height: '2rem', borderRadius: '0.25rem', color: 'white' }}><i className="fa-solid fa-chart-line"></i></span></Card.Title>
                            <Card.Subtitle className="mt-3 mb-3 fw-bold">Hogar 3–5 kW</Card.Subtitle>
                            <Card.Text className='mb-3'>
                                Balance ideal entre costo y ahorro mensual.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={4}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title><span style={{ backgroundColor: '#298F91', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2rem', height: '2rem', borderRadius: '0.25rem', color: 'white' }}><i className="fa-solid fa-chart-line"></i></span></Card.Title>
                            <Card.Subtitle className="mt-3 mb-2 fw-bold">PyME 10–20 kW</Card.Subtitle>
                            <Card.Text className='mb-3'>
                                Para operación diurna con buena irradiación.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={4}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title><span style={{ backgroundColor: '#298F91', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '2rem', height: '2rem', borderRadius: '0.25rem', color: 'white' }}><i className="fa-solid fa-chart-line"></i></span></Card.Title>
                            <Card.Subtitle className="mt-3 mb-3 fw-bold">Off-grid con baterías</Card.Subtitle>
                            <Card.Text className='mb-3'>
                                Autonomía en zonas sin red eléctrica.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default SolucionesPrincipal;
