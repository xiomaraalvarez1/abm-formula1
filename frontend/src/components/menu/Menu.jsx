import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './menu.css';

const Menu = ({ title }) => {
  const tablas = ["Automovil", "Circuito", "Contrato", "Empleado", "Equipo", "Gran Premio", "Participacion", "Piloto", "Resultado Temporada", "Rol", "Temporada"]
  const rutas = ["automoviles", "circuito", "contrato", "empleado", "equipo", "granPremio", "participacion", "piloto", "resultadoTemporada", "rol", "temporadas"]
  const [tablasSinActual, setTablas] = useState(tablas);
  const [rutasSinActual, setRutas] = useState(rutas);

  useEffect(() => {
    let tablasSinActual = tablas.filter(function(elemento){
        return elemento !== title
      })

    let rutasSinActual = rutas.filter(function(elemento){
      return rutas.indexOf(elemento) !== tablas.indexOf(title) 
    })

    console.log(tablasSinActual)
    console.log(rutasSinActual)
    setTablas(tablasSinActual)
    setRutas(rutasSinActual)
  }, []);


  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
    <div className="container-fluid">
    <Link to={`/`} >
    <img src='../../../public/imgBotones/logo.png' width="75" className="d-inline-block align-top icono" alt="logo" />
    </Link>
    <h4>
      <Link to={`/${rutas[tablas.indexOf(title)]}`} className="nav-link">{title}</Link>
    </h4>
      <div className="collapse navbar-collapse" id="navbarText">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          {tablasSinActual && tablasSinActual.map((valor, index) => (
            <li className="nav-item">
              <Link to={`/${rutasSinActual[index]}`} className="nav-link">{valor}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </nav>
    );
  };
export default Menu