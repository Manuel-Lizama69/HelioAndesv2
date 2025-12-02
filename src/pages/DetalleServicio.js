import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import SideMenu from "../components/sidemenu";

function DetalleServicio() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [servicio, setServicio] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({
        titulo: "",
        descripcion: "",
        icon: "",
    });

    useEffect(() => {
        axios
            .get("http://localhost:3001/api/servicios")
            .then((res) => {
                const lista = res.data.servicios || res.data;
                const encontrado = lista.find(s => String(s.id) === id);

                setServicio(encontrado);
                setFormData({
                    titulo: encontrado?.titulo || "",
                    descripcion: encontrado?.descripcion || "",
                    icon: encontrado?.icon || "",
                });
            })
            .catch((err) => console.log(err));
    }, [id]);


    if (!servicio) return "Cargando...";

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        axios
            .put(`http://localhost:3001/api/servicios/${id}`, formData)
            .then(() => navigate("/dashboard/servicios"))
            .catch((err) => console.log(err));
    };

    return (
        <div className="wrapper">
            <SideMenu />
            <div className="content-wrapper">
                <section className="content-header">
                    <h1>Detalle Servicio</h1>
                </section>

                <section className="content">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div className="card card-primary card-outline">
                                <div className="card-body text-center">
                                    {editMode ? (
                                        <>
                                            <input
                                                type="text"
                                                name="titulo"
                                                value={formData.titulo}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                            />
                                            <input
                                                type="text"
                                                name="icon"
                                                value={formData.icon}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                            />
                                            <textarea
                                                name="descripcion"
                                                value={formData.descripcion}
                                                onChange={handleChange}
                                                className="form-control mb-2"
                                            />
                                            <div className="mt-2">
                                                <button className="btn btn-success" onClick={handleSave}>
                                                    Guardar
                                                </button>
                                                <button
                                                    className="btn btn-secondary ml-2"
                                                    onClick={() => setEditMode(false)}
                                                >
                                                    Cancelar
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <h3>{servicio.titulo}</h3>
                                            <p>{servicio.descripcion}</p>
                                            <i className={`${servicio.icon} fa-2x`}></i>
                                            <div className="mt-3">
                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => setEditMode(true)}
                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    className="btn btn-secondary ml-2"
                                                    onClick={() => navigate("/dashboard/servicios")}
                                                >
                                                    Volver
                                                </button>
                                            </div>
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

export default DetalleServicio;
