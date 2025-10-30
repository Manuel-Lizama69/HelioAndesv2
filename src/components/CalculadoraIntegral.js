import React from 'react';
import { useState } from 'react';
import Table from 'react-bootstrap/Table';

function CalculadoraPrincipal() {



    const [potenciaPanel, setPotenciaPanel] = useState(0);
    const [cantidadPaneles, setCantidadPaneles] = useState(0);
    const [precioInversor, setPrecioInversor] = useState(0);
    const [precioBateria, setPrecioBateria] = useState(0);
    const [cantBaterias, setCantBaterias] = useState(0);
    const [estructuraCableado, setEstructuraCableado] = useState(0);
    const [instalacionBase, setInstalacionBase] = useState(0);
    const [pesoEnvio, setPesoEnvio] = useState(0);
    const [valorPie, setValorPie] = useState(0);

    // Estados de selects
    const [tipoTecho, setTipoTecho] = useState("");
    const [tipoRegion, setTipoRegion] = useState("");
    const [compInstal, setCompInstal] = useState("");
    const [tipoSubsidio, setTipoSubsidio] = useState("");
    const [tipoEnvio, setTipoEnvio] = useState("");
    const [garantia, setGarantia] = useState("");
    const [planPago, setPlanPago] = useState("");
    const [tipoPie, setTipoPie] = useState("");



    const panelW = Number(potenciaPanel);
    const cantPanel = Number(cantidadPaneles);
    const precioInv = Number(precioInversor);
    const precioBat = Number(precioBateria);
    const cantBat = Number(cantBaterias);
    const precioEstruc = Number(estructuraCableado);
    const instBase = Number(instalacionBase);
    const peso = Number(pesoEnvio);
    const pieValor = Number(valorPie);

    const potenciaEstimada = (panelW * cantPanel) / 1000;
    const subtotalEquipos = precioInv + (precioBat * cantBat) + precioEstruc;

    let recargoTechoPct = 0;
    if (tipoTecho === "1") recargoTechoPct = 0.05;
    if (tipoTecho === "2") recargoTechoPct = 0.02;
    if (tipoTecho === "3") recargoTechoPct = 0.07;
    const recargoTecho = subtotalEquipos * recargoTechoPct;

    let complejidadPct = 0;
    if (compInstal === "2") complejidadPct = 0.08;
    if (compInstal === "3") complejidadPct = 0.15;
    const instalacionFinal = instBase + (instBase * complejidadPct);

    let subsidioPct = 0;
    if (tipoSubsidio === "2") subsidioPct = -0.08;
    if (tipoSubsidio === "3") subsidioPct = -0.05;
    const subsidio = subtotalEquipos * subsidioPct;

    let garantiaPct = 0;
    if (garantia === "12") garantiaPct = 0.02;
    if (garantia === "24") garantiaPct = 0.04;
    if (garantia === "36") garantiaPct = 0.06;
    const garantiaCosto = subtotalEquipos * garantiaPct;

    let envioBase = 0;
    if (tipoRegion === "1") envioBase = 5000;
    if (tipoRegion === "2") envioBase = 9000;
    if (tipoRegion === "3") envioBase = 10000;
    if (tipoRegion === "4") envioBase = 15000;

    let envioTotal = envioBase + (peso * 700);
    if (tipoEnvio === "2") envioTotal *= 1.2;

    const equiposConRecargo = subtotalEquipos + recargoTecho + subsidio;
    const iva = (equiposConRecargo + instalacionFinal) * 0.19;
    const totalAntesFinanciar = equiposConRecargo + instalacionFinal + iva + envioTotal + garantiaCosto;

    let tasaMensual = 0;
    let cuotas = 1;
    if (planPago === "6") { tasaMensual = 0.012; cuotas = 6; }
    if (planPago === "12") { tasaMensual = 0.011; cuotas = 12; }
    if (planPago === "24") { tasaMensual = 0.010; cuotas = 24; }

    let pieCalculado = 0;
    if (tipoPie === "porcentaje") pieCalculado = totalAntesFinanciar * (pieValor / 100);
    else if (tipoPie === "monto") pieCalculado = pieValor;
    if (pieCalculado > totalAntesFinanciar) pieCalculado = totalAntesFinanciar;

    const montoFinanciar = totalAntesFinanciar - pieCalculado;
    const interesTotal = montoFinanciar * tasaMensual * cuotas;
    const cuota = cuotas > 1 ? (montoFinanciar + interesTotal) / cuotas : totalAntesFinanciar;
    const totalFinal = montoFinanciar + interesTotal + pieCalculado;

    const advertencia =
        potenciaEstimada > 7 && cantBat === 0
            ? "⚠️ Recomendado considerar almacenamiento para estabilidad del sistema."
            : "";



    //const Total = precioCpu + precioGpu + cantRam - cantDescuento;


    return (
        <div className="seccion-calculadora py-5 w-100" id="demo-calculadora">
            <div className="container">
                <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mb-4'>
                    <h4 className="fw-bold fs-2">DEMO calculadora</h4>
                    <span>Maquetado de formulario y resumen(Sin lógica JS en este mockup).</span>
                </div>
                <div className="row">
                    <h4 className="fw-bold fs-2">Formulario</h4>
                    <div className="col-lg-6 mt-3">
                        <div className="row g-3">
                            <div className="col-6 rounded">
                                <label className="form-label" htmlFor="potenciaPanel">Potencia del panel (W)</label>
                                <input
                                    id="potenciaPanel"
                                    name="potenciaPanel"
                                    type="number"
                                    className="form-control"
                                    placeholder="450"
                                    value={potenciaPanel}
                                    onChange={(e) => setPotenciaPanel(e.target.value)}
                                />
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="cantidadPaneles">Cantidad de paneles</label>
                                <input
                                    id="cantidadPaneles"
                                    name="cantidadPaneles"
                                    type="number"
                                    className="form-control"
                                    placeholder="8"
                                    value={cantidadPaneles}
                                    onChange={(e) => setCantidadPaneles(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Fila 2: Inversor y Batería */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="precioInversor">Inversor (precio)</label>
                                <input
                                    id="precioInversor"
                                    name="precioInversor"
                                    type="number"
                                    className="form-control"
                                    placeholder="650000"
                                    value={precioInversor}
                                    onChange={(e) => setPrecioInversor(e.target.value)}
                                />
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="precioBateria">Batería (precio unidad)</label>
                                <input
                                    id="precioBateria"
                                    name="precioBateria"
                                    type="number"
                                    className="form-control"
                                    placeholder="320000"
                                    value={precioBateria}
                                    onChange={(e) => setPrecioBateria(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Fila 3: Cantidad baterías y Estruct./Cableado */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="cantBaterias">Cantidad de baterías</label>
                                <input
                                    id="cantBaterias"
                                    name="cantBaterias"
                                    type="number"
                                    className="form-control"
                                    placeholder="2"
                                    value={cantBaterias}
                                    onChange={(e) => setCantBaterias(e.target.value)}
                                />
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="estructuraCableado">Estruct./Cableado</label>
                                <input
                                    id="estructuraCableado"
                                    name="estructuraCableado"
                                    type="number"
                                    className="form-control"
                                    placeholder="180000"
                                    value={estructuraCableado}
                                    onChange={(e) => setEstructuraCableado(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Fila 4: Instalación base y Peso envío */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="instalacionBase">Instalación base</label>
                                <input
                                    id="instalacionBase"
                                    name="instalacionBase"
                                    type="number"
                                    className="form-control"
                                    placeholder="250000"
                                    value={instalacionBase}
                                    onChange={(e) => setInstalacionBase(e.target.value)}
                                />
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="pesoEnvio">Peso envío (kg)</label>
                                <input
                                    id="pesoEnvio"
                                    name="pesoEnvio"
                                    type="number"
                                    className="form-control"
                                    placeholder="90"
                                    value={pesoEnvio}
                                    onChange={(e) => setPesoEnvio(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Fila 5: Tipo de techo y Región */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="tipoTecho">Tipo de techo</label>
                                <select
                                    id="tipoTecho"
                                    name="tipoTecho"
                                    className="form-select"
                                    value={tipoTecho}
                                    onChange={(e) => setTipoTecho(e.target.value)}
                                >
                                    <option value="">Seleccione tipo de techo</option>
                                    <option value="1">Teja/Asfalto (+5%)</option>
                                    <option value="2">Zinc/Planchas (+2%)</option>
                                    <option value="3">Hormigón (+7%)</option>
                                </select>
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="tipoRegion">Región</label>
                                <select
                                    id="tipoRegion"
                                    name="tipoRegion"
                                    className="form-select"
                                    value={tipoRegion}
                                    onChange={(e) => setTipoRegion(e.target.value)}
                                >
                                    <option value="">Seleccione Región</option>
                                    <option value="1">RM ($5.000)</option>
                                    <option value="2">Norte ($9.000)</option>
                                    <option value="3">Sur ($10.000)</option>
                                    <option value="4">Austral ($15.000)</option>
                                </select>
                            </div>
                        </div>

                        {/* Fila 6: Complejidad instalación y Subsidio */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="compInstal">Complejidad instalación</label>
                                <select
                                    id="compInstal"
                                    name="compInstal"
                                    className="form-select"
                                    value={compInstal}
                                    onChange={(e) => setCompInstal(e.target.value)}
                                >
                                    <option value="">Seleccione</option>
                                    <option value="1">Baja (0%)</option>
                                    <option value="2">Media (8%)</option>
                                    <option value="3">Alta (15%)</option>
                                </select>
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="tipoSubsidio">Subsidio</label>
                                <select
                                    id="tipoSubsidio"
                                    name="tipoSubsidio"
                                    className="form-select"
                                    value={tipoSubsidio}
                                    onChange={(e) => setTipoSubsidio(e.target.value)}
                                >
                                    <option value="">Seleccione</option>
                                    <option value="1">Sin subsidio (0%)</option>
                                    <option value="2">Residencial (8%)</option>
                                    <option value="3">Pyme (5%)</option>
                                </select>
                            </div>
                        </div>

                        {/* Fila 7: Método de envío y Garantía */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="tipoEnvio">Método de envío</label>
                                <select
                                    id="tipoEnvio"
                                    name="tipoEnvio"
                                    className="form-select"
                                    value={tipoEnvio}
                                    onChange={(e) => setTipoEnvio(e.target.value)}
                                >
                                    <option value="">Seleccione método de envío</option>
                                    <option value="1">Estándar (x1.00)</option>
                                    <option value="2">Exprés (x1.20)</option>
                                </select>
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="garantia">Garantía</label>
                                <select
                                    id="garantia"
                                    name="garantia"
                                    className="form-select"
                                    value={garantia}
                                    onChange={(e) => setGarantia(e.target.value)}
                                >
                                    <option value="">Seleccione garantía</option>
                                    <option value="12">12 meses (+2%)</option>
                                    <option value="24">24 meses (+4%)</option>
                                    <option value="36">36 meses (+6%)</option>
                                </select>
                            </div>
                        </div>

                        {/* Fila 8: Plan de pago y Tipo de pie */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="planPago">Plan de pago</label>
                                <select
                                    id="planPago"
                                    name="planPago"
                                    className="form-select"
                                    value={planPago}
                                    onChange={(e) => setPlanPago(e.target.value)}
                                >
                                    <option value="">Seleccione plan</option>
                                    <option value="contado">Contado (0%)</option>
                                    <option value="6">6 cuotas (1.2%)</option>
                                    <option value="12">12 cuotas (1.1%)</option>
                                    <option value="24">24 cuotas (1.0%)</option>
                                </select>
                            </div>
                            <div className="col-6">
                                <label className="form-label" htmlFor="tipoPie">Tipo de pie</label>
                                <select
                                    id="tipoPie"
                                    name="tipoPie"
                                    className="form-select"
                                    value={tipoPie}
                                    onChange={(e) => setTipoPie(e.target.value)}
                                >
                                    <option value="">Seleccione tipo</option>
                                    <option value="porcentaje">Porcentaje</option>
                                    <option value="monto">Monto fijo</option>
                                </select>
                            </div>
                        </div>

                        {/* Fila 9: Valor de pie */}
                        <div className="row g-3 mt-3">
                            <div className="col-6">
                                <label className="form-label" htmlFor="valorPie">Valor de pie</label>
                                <input
                                    id="valorPie"
                                    name="valorPie"
                                    type="number"
                                    className="form-control"
                                    placeholder="10"
                                    value={valorPie}
                                    onChange={(e) => setValorPie(e.target.value)}
                                />
                                <small className="text-muted d-block mt-1">Si es porcentaje, 10 = 10%</small>
                            </div>
                            <div className="col-6"></div>
                        </div>

                        {/* Botón limpiar */}
                        <div className="mt-3 ">
                            <button
                                className="btn btn-light me-2 border"
                                onClick={() => {
                                    setPotenciaPanel(0);
                                    setCantidadPaneles(0);
                                    setPrecioInversor(0);
                                    setPrecioBateria(0);
                                    setCantBaterias(0);
                                    setEstructuraCableado(0);
                                    setInstalacionBase(0);
                                    setPesoEnvio(0);
                                    setTipoTecho("");
                                    setTipoRegion("");
                                    setCompInstal("");
                                    setTipoSubsidio("");
                                    setTipoEnvio("");
                                    setGarantia("");
                                    setPlanPago("");
                                    setTipoPie("");
                                    setValorPie(0);
                                }}
                            >Reiniciar </button>
                            <button className="btn btn-light border"> Copiar resumen</button>
                        </div>
                    </div>

                    <div className='col-lg-6 mt-3 p-3 rounded'>
                        <h4 className="fw-bold fs-2 mb-3">Resumen</h4>
                        <Table striped bordered hover>
                            <tbody className='fs-5 fw-bold'>
                                <tr>
                                    <td>Potencia estimada (kW)</td>
                                    <td>{potenciaEstimada.toFixed(2)}</td>
                                </tr>
                                <tr>
                                    <td>Subtotal equipos</td>
                                    <td>$ {subtotalEquipos.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Recargo techo</td>
                                    <td>$ {recargoTecho.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Subsidio</td>
                                    <td>$ {subsidio.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Instalación final</td>
                                    <td>$ {instalacionFinal.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>IVA (19%)</td>
                                    <td>$ {iva.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Envío</td>
                                    <td>$ {envioTotal.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Garantía</td>
                                    <td>$ {garantiaCosto.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Total antes de financiar</td>
                                    <td>$ {totalAntesFinanciar.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Pie</td>
                                    <td>$ {pieCalculado.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Interés total</td>
                                    <td>$ {interesTotal.toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <td>Cuota</td>
                                    <td>$ {cuota.toLocaleString()}</td>
                                </tr>
                                <tr style={{ backgroundColor: '#F2F2B1' }}>
                                    <td className="fw-bold">Total final</td>
                                    <td className="fw-bold">${totalFinal.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </Table>

                        {advertencia && (
                            <div className="alert alert-warning mt-3" role="alert">
                                {advertencia}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}



export default CalculadoraPrincipal;