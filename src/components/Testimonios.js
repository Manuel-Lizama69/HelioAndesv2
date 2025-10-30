import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';

function TestimoniosPrincipal() {
    return (
        <Container className="mt-4 mb-4 p-3 rounded ">
            <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                <h4 className="mb-0">Testimonios</h4>
                <span className='text-muted text-center text-md-end'>
                    Clientes que confían en HelioAndes.
                </span>
            </div>

            <Row className="g-4">
                <Col xs={12} md={4}>
                    <Card className="h-100 ">
                        <Card.Body>
                            <Card.Title className='mt-2 text-align-left'>
                                <i className="fw-bold fs-6 ">Alejandra, Ñuñoa</i>
                            </Card.Title>
                            <Card.Subtitle className="mt-3 mb-2 text-muted"></Card.Subtitle>
                            <Card.Text className='text-muted'>
                                "Instalacion rápida y ahorro visible en la primera boleta."
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={4}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title className='mt-2 text-align-left'>
                                <i className="fw-bold fs-6">Diego, Valdivia</i>
                            </Card.Title>
                            <Card.Subtitle className="mt-3 mb-2 text-muted">
                            </Card.Subtitle>
                            <Card.Text className='text-muted'>
                                "El monitoreo me permite proyectar bien los consumos"
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={4}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title className='mt-2 text-align-left'>
                                <i className="fw-bold fs-6">Carla, Copiapó</i>
                            </Card.Title>
                            <Card.Subtitle className="mt-3 mb-2 text-muted"></Card.Subtitle>
                            <Card.Text className='text-muted'>
                                "Excelente asesoría y postventa. 100% recomendado."                                
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default TestimoniosPrincipal;
