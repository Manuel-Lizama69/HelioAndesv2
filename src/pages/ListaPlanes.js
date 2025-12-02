import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import SideMenu from "../components/sidemenu";
import "../index.css"; // Asegúrate de tener el CSS

function ListadorPlanes() {
  const [planes, setPlanes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/planes")
      .then((response) => setPlanes(response.data))
      .catch((error) => console.log(error));
  }, []);

  const formatearPrecio = (valor) =>
    valor ? `$${valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` : "Sin precio";

  return (
    <div className="wrapper">
      <SideMenu />
      <div className="content-wrapper responsive-wrapper">
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1>Planes</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">
                    <Link to="/dashboard">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Planes</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="card card-solid">
            <div className="card-body pb-0">
              <div className="row">
                {planes.map((plan) => (
                  <div
                    key={plan.id}
                    className="col-12 col-sm-6 col-md-4 d-flex align-items-stretch mb-4"
                  >
                    <div className="card bg-light d-flex flex-fill">
                      <div className="card-header text-muted border-bottom-0">
                        {plan.duracion || "Sin duración definida"}
                      </div>

                      <div className="card-body pt-0">
                        <div className="row">
                          <div className="col-7">
                            <h2 className="lead">
                              <b>{plan.nombre}</b>
                            </h2>
                            <p className="text-muted text-sm">
                              <b>Características: </b>
                              {plan.caracteristicas}
                            </p>

                            <ul className="ml-4 mb-0 fa-ul text-muted">
                              <li className="small">
                                <span className="fa-li">
                                  <i className="fas fa-money-bill" />
                                </span>
                                Precio: {formatearPrecio(plan.precio)}
                              </li>
                              <li className="small">
                                <span className="fa-li">
                                  <i className="fas fa-clock" />
                                </span>
                                Duración: {plan.duracion || "No definida"}
                              </li>
                            </ul>
                          </div>

                          <div className="col-5 text-center">
                            <img
                              src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
                              alt="icono-plan"
                              className="img-circle img-fluid"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="card-footer">
                        <div className="text-right">
                          <Link
                            to={`/dashboard/planes/${plan.id}`}
                            className="btn btn-sm btn-primary"
                          >
                            <i className="fas fa-folder" /> Ver Plan
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-footer">
              <nav aria-label="Planes Page Navigation">
                <ul className="pagination justify-content-center m-0">
                  <li className="page-item active">
                    <a className="page-link" href="#">
                      1
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ListadorPlanes;
