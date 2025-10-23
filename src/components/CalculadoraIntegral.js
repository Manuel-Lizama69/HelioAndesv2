import React from 'react';
import { useState } from 'react';
import Table from 'react-bootstrap/Table';

function CalculadoraPrincipal() {



    const [potenciaPanel, setPotenciaPanel] = useState(0);
    const [precioInversor, setPrecioInversor] = useState(0);
    const [cantBaterias, setCantBaterias] = useState(0);
    const [instalcionBase, setInstalacionBase] = useState(0);
    const [tipoTecho, setTipoTecho] = useState("");

    const [tipoRegion, setTipoRegion] = useState("");
    const [compInstal, setCompInstal] = useState("");
    const [tipoSubsidio, setTipoSubsidio] = useState("");
    const [tipoEnvio, setTipoEnvio] = useState("");
    const [planPago, setPlanPago] = useState("");
    const [tipoPie, setTipoPie] = useState("");

    


    //const Total = precioCpu + precioGpu + cantRam - cantDescuento;


    return (
        <div>
            <div className='row'>
                <div className='col-lg-12 text-center bg-secondary text-white p-3 rounded'>
                    <h2>DEMO calculadora</h2>
                    <h4>Formulario</h4>
                </div>
            </div>

            <div className='row mt-3'>
                <div className='col-lg-6'>

                    <label className='form-label' htmlFor='potenciaPanel'>Potencia del panel (W)</label>
                    <input id='potenciaPanel' name='potenciaPanel' placeholder='450' type='number' className='form-control' value={potenciaPanel} onChange={(e) => setPotenciaPanel(e.target.value)}></input>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='precioInversor'>Inversor (precio)</label>
                        <input type='number' id='precioInversor' name='precioInversor' className='form-control' value={precioInversor} placeholder='250000' onChange={(e) => setPrecioInversor(e.target.value)}></input>
                    </div>
                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='cantBaterias'>Cantidad baterías</label>
                        <input type='number' id='cantBaterias' name='cantBaterias' className='form-control' value={cantBaterias} placeholder='250000' onChange={(e) => setCantBaterias(e.target.value)}></input>
                    </div>
                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='instalcionBase'>Instalacíon base</label>
                        <input type='number' id='instalcionBase' name='instalcionBase' className='form-control' value={instalcionBase} placeholder='250000' onChange={(e) => setInstalacionBase(e.target.value)}></input>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoTecho'>Tipo de techo</label>
                        <select className='form-select' id='tipoTecho' name='tipoTecho' value={tipoTecho} onChange={(e) => setTipoTecho(e.target.value)}>
                            <option>Seleccione tipo de techo</option>
                            <option value={1}>Teja/Asfalto (+5%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>Zinc/Planchas (+2%)</option> {/*RECARGO + 2%*/}
                            <option value={3}>Hormigón (+7%)</option> {/* RECARGO + 7%*/}
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoRegion'>Región</label>
                        <select className='form-select' id='tipoRegion' name='tipoRegion' value={tipoRegion} onChange={(e) => setTipoRegion(e.target.value)}>
                            <option>Seleccione Región</option>
                            <option value={1}>RM ($5.000)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>Norte ($9.000)</option> {/*RECARGO + 2%*/}
                            <option value={3}>Sur ($10.000) </option> {/* RECARGO + 7%*/}
                            <option value={4}>Austral ($15.000) </option> {/* RECARGO + 7%*/}
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='compInstal'>Complejidad de instalación</label>
                        <select className='form-select' id='compInstal' name='compInstal' value={compInstal} onChange={(e) => setCompInstal(e.target.value)}>
                            <option>Complejidad de instalación</option>
                            <option value={1}>Baja (0%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>Media (8%)</option> {/*RECARGO + 2%*/}
                            <option value={3}>Alta (15%) </option> {/* RECARGO + 7%*/}
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoSubsidio'>Subsidio</label>
                        <select className='form-select' id='tipoSubsidio' name='tipoSubsidio' value={tipoSubsidio} onChange={(e) => setTipoSubsidio(e.target.value)}>
                            <option>Seleccione subsidio</option>
                            <option value={1}>Sin subsidio (0%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>Residencial  (8%)</option> {/*RECARGO + 2%*/}
                            <option value={3}>Pyme  (5%) </option> {/* RECARGO + 7%*/}
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoEnvio'>Método de envío</label>
                        <select className='form-select' id='tipoEnvio' name='tipoEnvio' value={tipoEnvio} onChange={(e) => setTipoEnvio(e.target.value)}>
                            <option>Seleccione método de envío</option>
                            <option value={1}>Estándar  (x1.00)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>Exprés  (x1.20)</option> {/*RECARGO + 2%*/}
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoEnvio'>Garantía </label>
                        <select className='form-select' id='tipoEnvio' name='tipoEnvio' value={tipoEnvio} onChange={(e) => setTipoEnvio(e.target.value)}>
                            <option>Seleccione garantía </option>
                            <option value={1}>12 meses  (+2%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>24 meses   (+4%)</option> {/*RECARGO + 2%*/}
                            <option value={2}>36 meses   (+6%)</option> {/*RECARGO + 2%*/}
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='planPago'>Plan de pago </label>
                        <select className='form-select' id='planPago' name='planPago' value={planPago} onChange={(e) => setPlanPago(e.target.value)}>
                            <option>Seleccione garantía </option>
                            <option value={1}>Contado (0%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={1}>6 cuotas (1.2%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={1}>12 cuotas (1.1%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={1}>24 cuotas (1.0%)</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            
                        </select>
                    </div>

                    <div className='form-group mt-3'>
                        <label className='form-label' htmlFor='tipoPie'>Tipo de pie </label>
                        <select className='form-select' id='tipoPie' name='tipoPie' value={tipoPie} onChange={(e) => setTipoPie(e.target.value)}>
                            <option>Seleccione tipo de pie </option>
                            <option value={1}>Porcentaje</option> {/* RECARGO ESTRUCTURA + 5% SOBRE SUBTOTAL EQUIPOS*/}
                            <option value={2}>Monto fijo</option> {/*RECARGO + 2%*/}
                        </select>
                    </div>


                    <div className='form-group mt-3'>
                        <a className='btn btn-warning' onClick={(e) => {

                            potenciaPanel(0);
                            precioInversor(0);
                            cantBaterias(0);
                            instalcionBase(0);
                            tipoTecho("");

                        }} ><i class="fa-solid fa-poo"></i> Limpiar </a>
                    </div>

                </div>

                <div className='col-lg-6'>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Concepto</th>
                                <th>Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Subtotal</td>
                                <td>$ {parseInt(cantBaterias).toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>IVA (19%)</td>
                                <td>$ {cantBaterias.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>Descuento </td>
                                <td>$ {cantBaterias.toLocaleString()}</td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td>Total</td>
                                <td>$ {cantBaterias.toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </Table>
                </div>

            </div>
        </div>

    );
}

export default CalculadoraPrincipal;