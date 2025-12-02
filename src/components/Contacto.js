import React from 'react';
import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function ContactoPrincipal() {
    const [nombre, setNombre] = useState("");
    const [correoElectronico, setCorreoElectronico] = useState("");
    const [mensaje, setMensaje] = useState("");

    return (
        <Form>
            <div className="row mt-3 mb-4">
                <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                    <h4 className="">Contacto</h4>
                    <span>Cuéntanos tu proyecto y agenda una asesoría</span>
                </div>

                <div className="col-lg-9 col-md-10 col-sm-12 p-3 bg-white rounded shadow-sm">

                    <div className='d-flex gap-4'>
                        <div className='form-group mt-3 flex-fill'>
                            <label className='form-label' htmlFor='nombre'>Nombre</label>
                            <input type='text' id='nombre' name='nombre' className='form-control' value={nombre} placeholder='Tu nombre' onChange={(e) => setNombre(e.target.value)}></input>
                        </div>

                        <div className='form-group mt-3 flex-fill'>
                            <label className='form-label' htmlFor='correoElectronico'>Correo Electrónico</label>
                            <input type='email' id='correoElectronico' name='correoElectronico' className='form-control' value={correoElectronico} placeholder='tucorreo@dominio.com' onChange={(e) => setCorreoElectronico(e.target.value)}></input>
                        </div>
                    </div>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                        <Form.Label>Mensaje </Form.Label>
                        <Form.Control as="textarea" rows={3} placeholder="Descrive brevemente tu necesidad" value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                        />
                    </Form.Group>

                    <div className='d-flex gap-2 mt-3'>
                        <Button className='mt-2' style={{ backgroundColor: '#298F91', borderColor: '#1B5D5E' }}>Enviar</Button>
                        <Button className='mt-2 btn-light border' onClick={() => {
                            setNombre("");
                            setCorreoElectronico("");
                            setMensaje("");
                        }}>Limpiar</Button>
                    </div>

                </div>
            </div>
        </Form>
    );
}

export default ContactoPrincipal;
