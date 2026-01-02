import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import granPremioServices from "../../services/granPremioServices";
import circuitoServices from "../../services/circuitoServices";
import temporadasServices from "../../services/temporadasServices";
import Menu from '../menu/Menu.jsx';
import './granPremio.css';

export const ActualizarGranPremio = () => {
  const {} = useSearchParams();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [granPremio, setgranPremio] = useState();
  const { state } = useLocation();
  const [circuitos, setCircuitos] = useState([]);
  const [temporadas, setTemporadas] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
 
  useEffect(() => {
    console.log(state.idGP)
    granPremioServices.getGranPremioById(state.idGP).then((data) => setgranPremio(data))
  }, [])
  
  const volver = () => {
    navigate(`/granPremio`)
  }

  useEffect(() => {
    const getCircuitos = async () => {
      try {
        const response = await circuitoServices.getCircuitos();
        setCircuitos(response);

      } catch (error) {
        console.error('Error Get circuito:', error);
        setErrorMessage('Error al obtener los circuitos');
      }
    };
    getCircuitos();
  }, []);

  useEffect(() => {
    const getTemporadas = async () => {
      try {
        const response = await temporadasServices.getTemporadas();
        setTemporadas(response);

      } catch (error) {
        console.error('Error Get Temporada:', error);
        setErrorMessage('Error al obtener los Temporadas');
      }
    };
    getTemporadas();
  }, []);

  const onSubmit = async (data) => {
    const granPremio = {
      idGP: state.idGP,  
      nombre: data.nombre,
      fecha: data.fecha,
      idTemporada: parseInt(data.idTemporada), // Esto son desplegables
      idCircuito: data.idCircuito // Esto son desplegables
    }
    try{
        await granPremioServices.putGranPremio(granPremio)
        navigate('/granPremio')
    } 
    catch(error){
        console.log("Error al Actualizar GRAN PREMIO", error)
    }
  };

  return (
    <>
    <Menu title="Gran Premio"/>
    <div className="m-4">
    <div className="card formMod" style={{ margin: '0 auto', maxWidth: '625px' }}>
    <div className="tituloRegistrar"><div className='tituloR'><h3>MODIFICAR</h3></div></div>
      {granPremio && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="col-12 campoM">
            <label htmlFor="nombre" className="form-label text-start w-100">Nombre:</label>
            <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`} {...register("nombre", { value: granPremio.nombre })} />
          </div>
          <div className="col-12 campoM">
            <label htmlFor="fecha" className="text-start w-100">Fecha:</label>
            <input type="text" className={`form-control ${errors.name ? 'is-invalid' : ''}`}{...register("fecha", { value: granPremio.fecha })} />
          </div>
          <div className="col-12 campoM">
            <label htmlFor="circuito" className="text-start w-100">Circuito:</label>
            <select className={`form-control ${errors.circuito ? 'is-invalid' : ''}`} {...register('idCircuito', { value: granPremio.idCircuito })}>
              {circuitos.map((circuito) => (
                <option key={circuito.idCircuito} value={circuito.idCircuito} selected={granPremio.idCircuito === circuito.idCircuito}>{circuito.nombre}</option>
              ))}
            </select>
          </div>
          <div className="col-12 campoM">
            <label htmlFor="temp" className="text-start w-100">Temporada:</label>
            <select className={`form-control ${errors.temp ? 'is-invalid' : ''}`} {...register('idTemporada', { value: granPremio.idTemporada })}>
              {temporadas.map((temporada) => (
                <option key={temporada.idTemporada} value={temporada.idTemporada} selected={granPremio.idTemporada === temporada.idTemporada}>{temporada.anio}</option>
              ))}
            </select>
          </div>
                <div className="row botonesRV">
                <div className="col-6">
                <button className="btn btn-outline-secondary" type="submit">Registrar</button>
                </div>
                <div className="col-6">
                <button className="btn btn-outline-secondary" onClick={() => {volver()}}>
                    Volver
                </button>
                </div>
            </div>
          {errorMessage && (
            <div className="col-12 mt-3">
              <div className="alert alert-danger" role="alert">
                {errorMessage}
              </div>
            </div>
          )}
        </form>
      )}
    </div>
    </div>
    </>
  );
};
