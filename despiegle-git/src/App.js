import React from "react";
import "./App.css";

function App() {
  const handleConocenos = () => {
    alert("Bienvenido al Centro de Mercado, Logística y Tecnología de la Información.");
  };

  const handleVerMas = (titulo) => {
    alert(`Más información sobre ${titulo}`);
  };

  return (
    <div>
      {/* Sección principal */}
      <section className="hero">
        <h1>Centro de Mercado, Logística y Tecnología de la Información</h1>
        <p>
          Impulsamos la innovación, la eficiencia y la conectividad para fortalecer el desarrollo empresarial y tecnológico.
        </p>
        <button className="btn-conocenos" onClick={handleConocenos}>
          Conócenos
        </button>
      </section>

      {/* Sección de tarjetas */}
      <section className="cards-container">
        <div className="card">
          <h2>Logística y Distribución</h2>
          <p>
            Creamos estrategias eficientes para optimizar la cadena de suministro,
            asegurando rapidez, trazabilidad y sostenibilidad en cada proceso.
          </p>
          <button onClick={() => handleVerMas("Logística y Distribución")}>Ver más</button>
        </div>

        <div className="card">
          <h2>Mercado y Comercio</h2>
          <p>
            Potenciamos la digitalización del comercio mediante análisis de datos,
            estrategias de marketing y plataformas tecnológicas innovadoras.
          </p>
          <button onClick={() => handleVerMas("Mercado y Comercio")}>Ver más</button>
        </div>

        <div className="card">
          <h2>Tecnología de la Información</h2>
          <p>
            Promovemos soluciones tecnológicas en software, ciberseguridad y redes inteligentes
            que impulsan la transformación digital.
          </p>
          <button onClick={() => handleVerMas("Tecnología de la Información")}>Ver más</button>
        </div>
      </section>
    </div>
  );
}

export default App;
