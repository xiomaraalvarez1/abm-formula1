import React from 'react';
import { Link } from 'react-router-dom';
import './botones.css';

export const Botones = () => {
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
          <img src='../../../public/imgBotones/logo.png' width="95" className="d-inline-block align-top log" alt="logo" />
        </div>
      </nav>
      <div className='contenedor-botones'>
        <div className="row justify-content-center cont">
          <div className="col-md-6">
            <div className="boton">
              <Link className="nav-link" to="/automoviles"><img src='../../../public/imgBotones/automovil.png' className="imagen" width="50%" alt="automovil" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/circuito"><img src='../../../public/imgBotones/circuito.png' className="imagen" width="50%" alt="circuito" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/contrato"><img src='../../../public/imgBotones/contrato.png' className="imagen" width="50%" alt="contrato" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/empleado"><img src='../../../public/imgBotones/empleado.png' className="imagen" width="50%" alt="empleado" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/granPremio"><img src='../../../public/imgBotones/granPremio.png' className="imagen" width="50%" alt="granPremio" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/participacion"><img src='../../../public/imgBotones/participacion.png' className="imagen" width="50%" alt="participacion" /></Link>
            </div>
          </div>
          <div className="col-md-6 botones">
            <div className="boton">
              <Link className="nav-link" to="/resultadosTemporada"><img src='../../../public/imgBotones/resultadosTemporada.png' className="imagen" width="50%" alt="resultadosTemporada" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/rol"><img src='../../../public/imgBotones/rol.png' className="imagen" width="50%" alt="rol" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/equipo"><img src='../../../public/imgBotones/equipos.png' className="imagen" width="50%" alt="equipos" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/piloto"><img src='../../../public/imgBotones/piloto.png' className="imagen" width="50%" alt="piloto" /></Link>
            </div>
            <div className="boton">
              <Link className="nav-link" to="/temporadas"><img src='../../../public/imgBotones/temporada.png' className="imagen" width="50%" alt="temporada" /></Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
