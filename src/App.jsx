import React from "react";
import ReactDOM from "react-dom";

//import CompPolitica from "remotePolitica/MiComponentePolitica"; //mi componente que estaba en localhost:3000
import CompTecnologia from "remoteTecnologia/MiComponenteTecnologia";  
import CompEconomia from "remoteEconomia/EcoComponent";
import CompDeporte from "remoteDeportes/MiCompDeporte"; 
//import CompCultura from "remoteCultura/MiComponenteCultura";
import CompCiencia from "remoteCiencia/MiComponenteCiencia";
import CompSalud from "remoteSalud/MiComponenteSalud";
//import CompViajes from "remoteViajes/MiComponenteViajes";
import CompEntretenimiento from "remoteEntretenimiento/MiComponenteEntretenimiento";
//import CompFarandula from "remoteFarandula/MiComponentePolitica";

const App = () => (
  <main className="container">
  <section className="section-grid">

    <div className="seccion seccion-a"> 
      <h2>Política</h2>
        
    </div>


    <div className="seccion seccion-b">
      <h2>Economía</h2>
      Noticias de Economía
      <CompEconomia/>
    </div>

    <div className="seccion seccion-c">
      <h2>Deportes</h2>
      <CompDeporte/>
    </div>

    <div className="seccion seccion-d">
      <h2>Cultura</h2>
      {/* <CompCultura/> */}
    </div>
    <div className="seccion seccion-e">
      <h2>Tecnología</h2>
      <CompTecnologia/>
    </div>
    <div className="seccion seccion-f">
      <h2>Ciencia</h2>
      <CompCiencia/>
    </div>
    <div className="seccion seccion-g">
      <h2>Salud</h2>
      <CompSalud/>
      </div>
    <div className="seccion seccion-h">
      <h2>Viajes</h2>
      
    </div>
    <div className="seccion seccion-i">
      <h2>Entretenimiento</h2>
      <CompEntretenimiento/>
     </div>

 <div className="seccion seccion-a">
      <h2>Farandula</h2>
      {/* <CompFarandula/> */}
     </div>

  </section>

</main>
);

ReactDOM.render(<App />, document.getElementById("app"));
