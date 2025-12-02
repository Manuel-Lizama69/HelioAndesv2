import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import SideMenu from "../components/sidemenu";

function DetallePlan() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [plan, setPlan] = useState(null);
    const [editar, setEditar] = useState(false);
    const [form, setForm] = useState({
        nombre: "",
        duracion: "",
        caracteristicas: "",
        precio: ""
    });

    useEffect(() => {
        axios
            .get("http://localhost:3001/api/planes")
            .then((response) => {
                const lista = response.data.planes || response.data;
                const encontrado = lista.find(p => String(p.id) === id);

                setPlan(encontrado);
                setForm({
                    nombre: encontrado?.nombre || "",
                    duracion: encontrado?.duracion || "",
                    caracteristicas: encontrado?.caracteristicas || "",
                    precio: encontrado?.precio || ""
                });
            })
            .catch((error) => console.log(error));
    }, [id]);


    const formatearPrecio = (valor) => {
        if (valor === undefined || valor === null) return "Sin precio";
        return `$${valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleGuardar = () => {
        axios
            .put(`http://localhost:3001/api/planes/${id}`, form)
            .then((response) => {
                setPlan(response.data);
                setEditar(false);
            })
            .catch((error) => console.log(error));
    };

    if (!plan) return "Cargando...";

    return (
        <div className="wrapper">
            <SideMenu />
            <div className="content-wrapper">
                <section className="content-header">
                    <div className="container-fluid">
                        <div className="row mb-2">
                            <div className="col-sm-6">
                                <h1>{editar ? "Editar Plan" : plan.nombre}</h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item">
                                        <Link to="/dashboard/planes">Planes</Link>
                                    </li>
                                    <li className="breadcrumb-item active">
                                        {editar ? "Editar" : "Detalle"}
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="content">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div className="card card-primary card-outline">
                                <div className="card-body box-profile text-center">
                                    <img
                                        className="profile-user-img img-fluid img-circle mb-3"
                                        src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
                                        alt="Plan"
                                    />

                                    {editar ? (
                                        <>
                                            <input
                                                type="text"
                                                name="nombre"
                                                value={form.nombre}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                                placeholder="Nombre del plan"
                                            />
                                            <input
                                                type="text"
                                                name="duracion"
                                                value={form.duracion}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                                placeholder="Duración"
                                            />
                                            <textarea
                                                name="caracteristicas"
                                                value={form.caracteristicas}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                                placeholder="Características"
                                            />
                                            <input
                                                type="number"
                                                name="precio"
                                                value={form.precio}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                                placeholder="Precio"
                                            />
                                            <button
                                                className="btn btn-success mt-2"
                                                onClick={handleGuardar}
                                            >
                                                Guardar
                                            </button>
                                            <button
                                                className="btn btn-secondary mt-2 ml-2"
                                                onClick={() => setEditar(false)}
                                            >
                                                Cancelar
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <h3 className="profile-username">{plan.nombre}</h3>
                                            <p className="text-muted">{plan.duracion}</p>
                                            <strong>Características</strong>
                                            <p className="text-muted">{plan.caracteristicas}</p>
                                            <strong>Precio</strong>
                                            <p className="text-muted">{formatearPrecio(plan.precio)}</p>

                                            <button
                                                className="btn btn-primary mt-3"
                                                onClick={() => setEditar(true)}
                                            >
                                                Editar
                                            </button>
                                            <Link
                                                to="/dashboard/planes"
                                                className="btn btn-secondary mt-3 ml-2"
                                            >
                                                Volver
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default DetallePlan;
