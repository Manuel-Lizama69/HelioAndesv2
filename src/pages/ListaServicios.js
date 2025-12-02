import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ListadorServicios() {
  const [servicios, setServicios] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/servicios")
      .then((response) => setServicios(response.data.servicios || response.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="wrapper">
      <div className="content-wrapper" style={{ marginLeft: "250px" }}>
        <section className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1>Servicios</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item"><Link to="/dashboard">Dashboard</Link></li>
                  <li className="breadcrumb-item active">Servicios</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="content">
          <div className="card card-solid">
            <div className="card-body pb-0">
              <div className="row">
                {servicios.map((serv) => (
                  <div key={serv.id} className="col-12 col-sm-6 col-md-6 d-flex align-items-stretch mb-4">
                    <div className="card bg-light d-flex flex-fill">
                      <div className="card-body pt-0">
                        <div className="row">
                          <div className="col-7">
                            <h2 className="lead"><b>{serv.titulo}</b></h2>
                            <p className="text-muted text-sm">{serv.descripcion}</p>
                          </div>
                          <div className="col-5 text-center">
                            <i className={`${serv.icon} fa-3x`} style={{ color: "#007bff" }}></i>
                          </div>
                        </div>
                      </div>

                      <div className="card-footer">
                        <div className="text-right">
                          <Link
                            to={`/dashboard/servicios/${serv.id}`}
                            className="btn btn-sm btn-primary"
                          >
                            Ver Servicio
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ListadorServicios;
