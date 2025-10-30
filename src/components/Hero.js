import { ArrowRight, Download } from "lucide-react";
import React from "react";
import bannerprincipal from "../assets/images/bannerprincipal.jpg";

function HeroPrincipal() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-container">
        <div className="hero-text">
          <span className="tag">Energía limpia</span>

          <h1>
            Energía solar accesible y confiable para tu hogar o pyme
          </h1>

          <p>
            Reduce tu boleta, conoce el costo estimado y ahorra mensualmente con energía.
            La DEMO te guía con datos reales e informados.
          </p>

          <div className="hero-buttons">
            <a href="#demo-calculadora" className="btn-primary">
              Ver DEMO
              <ArrowRight className="icon" />
            </a>

            <a href="/catalogo-helioandes.pdf" download className="btn-outline">
              <Download className="icon" />
              Descargar catálogo
            </a>
          </div>
        </div>

        <div className="hero-image d-none d-md-block">
          <img
            src={bannerprincipal}
            alt="Paneles solares"
            style={{ width: "100%", borderRadius: "1rem", objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
}

export default HeroPrincipal;
