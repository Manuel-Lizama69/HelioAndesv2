import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';

function ServiciosPrincipal() {
    // 🎨 Colores base extraídos del diseño S7
    const HELIO_TEAL = '#1E7B8B'; // Azul Oscuro/Teal principal
    const DARK_TEXT = '#333333'; // Gris Oscuro para títulos

    // Estilo para el fondo del ícono (se usa en cada tarjeta)
    const iconBackgroundStyle = {
        backgroundColor: HELIO_TEAL, 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        width: '2rem', 
        height: '2rem', 
        borderRadius: '0.25rem', 
        color: 'white'
    };

    return (
        <Container className="mt-4 mb-4 p-2 rounded">
            <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                {/* Aplicando el color gris oscuro al título */}
                <h4 className="mb-0" style={{ color: DARK_TEXT }}>Servicios</h4> 
                <span className='text-muted text-center text-md-end'>
                    Estudio energético, instalación certificada, monitoreo y mantención
                </span>
            </div>

            <Row className="justify-content-center g-4">
                {/* Tarjeta 1: Estudio energético */}
                <Col xs={12} sm={10} md={6} lg={3}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>
                                {/* Aplicando la variable de estilo al ícono */}
                                <span style={iconBackgroundStyle}><i className="fa-solid fa-bolt"></i></span>
                            </Card.Title>
                            <Card.Subtitle className="mt-2 mb-2 fw-bold" style={{ color: DARK_TEXT }}>Estudio energético</Card.Subtitle>
                            <Card.Text>
                                Análisis de consumo y propuesta ajustada a tu perfil.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Tarjeta 2: Instalación certificada */}
                <Col xs={12} sm={10} md={6} lg={3}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>
                                {/* Aplicando la variable de estilo al ícono */}
                                <span style={iconBackgroundStyle}><i className="fa-solid fa-screwdriver-wrench"></i></span>
                            </Card.Title>
                            <Card.Subtitle className="mt-2 mb-2 fw-bold" style={{ color: DARK_TEXT }}>Instalación certificada</Card.Subtitle>
                            <Card.Text>
                                Ejecutada por personal acreditado y normativa vigente.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Tarjeta 3: Monitoreo */}
                <Col xs={12} sm={10} md={6} lg={3}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>
                                {/* Aplicando la variable de estilo al ícono */}
                                <span style={iconBackgroundStyle}><i className="fa-solid fa-chart-line"></i></span>
                            </Card.Title>
                            <Card.Subtitle className="mt-2 mb-2 fw-bold" style={{ color: DARK_TEXT }}>Monitoreo</Card.Subtitle>
                            <Card.Text>
                                Seguimiento de rendimiento y alertas preventivas.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Tarjeta 4: Mantención */}
                <Col xs={12} sm={10} md={6} lg={3}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <Card.Title>
                                {/* Aplicando la variable de estilo al ícono */}
                                <span style={iconBackgroundStyle}><i className="fa-solid fa-wrench"></i></span>
                            </Card.Title>
                            <Card.Subtitle className="mt-2 mb-2 fw-bold" style={{ color: DARK_TEXT }}>Mantención</Card.Subtitle>
                            <Card.Text>
                                Planes periódicos para extender la vida útil del sistema.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ServiciosPrincipal;